package edu.atria.campusconnect.service;

import edu.atria.campusconnect.exception.GlobalExceptionHandler.InvalidReportException;
import edu.atria.campusconnect.exception.GlobalExceptionHandler.ReportNotFoundException;
import edu.atria.campusconnect.model.CampusReport;
import edu.atria.campusconnect.model.ItemCategory;
import edu.atria.campusconnect.model.ReportStatus;
import edu.atria.campusconnect.repository.CrudRepository;
import jakarta.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.regex.Pattern;

/**
 * Service Layer demonstrating:
 * - Dependency Injection (Constructor Injection)
 * - Input validation & sanitization
 * - Java Streams filtering
 * - Multithreading via ExecutorService for non-blocking campus desk notifications
 */
@Service
public class CampusReportService {

    private static final Logger log = LoggerFactory.getLogger(CampusReportService.class);
    private static final Pattern EMAIL_PATTERN =
            Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$");

    private final CrudRepository<CampusReport, String> repository;
    private final SmartMatchEngine smartMatchEngine;
    private final ExecutorService notificationExecutor = Executors.newFixedThreadPool(2);

    public CampusReportService(
            CrudRepository<CampusReport, String> repository,
            SmartMatchEngine smartMatchEngine) {
        this.repository = repository;
        this.smartMatchEngine = smartMatchEngine;
    }

    public List<CampusReport> listReports(String status, String category, String query) {
        String normStatus = status == null ? "all" : status.trim().toLowerCase(Locale.ROOT);
        String normCategory = category == null ? "all" : category.trim().toLowerCase(Locale.ROOT);
        String normQuery = query == null ? "" : query.trim().toLowerCase(Locale.ROOT);

        return repository.findAll().stream()
                .filter(item -> "all".equals(normStatus) || item.getStatus().getCode().equals(normStatus))
                .filter(item -> "all".equals(normCategory) || item.getCategory().getCode().equals(normCategory))
                .filter(item -> normQuery.isEmpty() || matchesSearch(item, normQuery))
                .toList();
    }

    public CampusReport getById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ReportNotFoundException(id));
    }

    public List<CampusReport> getSmartMatches(String id) {
        CampusReport target = getById(id);
        return smartMatchEngine.findTopMatches(target, repository.findAll(), 3);
    }

    public CampusReport createReport(
            String title,
            String statusRaw,
            String categoryRaw,
            String location,
            String reportedDateISO,
            String description,
            String contactEmail,
            String imageUrl) {

        String cleanTitle = requireText(title, "Title", 120);
        String cleanLocation = requireText(location, "Location", 140);
        String cleanDesc = requireText(description, "Description", 1000);
        String cleanEmail = requireText(contactEmail, "Contact email", 120);
        String cleanDate = requireText(reportedDateISO, "Date", 20);

        if (!EMAIL_PATTERN.matcher(cleanEmail).matches()) {
            throw new InvalidReportException("Please provide a valid contact email address.");
        }

        ReportStatus status = ReportStatus.fromCode(statusRaw);
        if (status == ReportStatus.RETURNED) {
            throw new InvalidReportException("New reports must be marked as 'lost' or 'found'.");
        }
        ItemCategory category = ItemCategory.fromCode(categoryRaw);

        String shortLoc = cleanLocation.contains(",")
                ? cleanLocation.substring(0, cleanLocation.indexOf(',')).trim()
                : cleanLocation;
        String shortDesc = cleanDesc.length() > 95
                ? cleanDesc.substring(0, 92) + "..."
                : cleanDesc;

        CampusReport report = CampusReport.builder()
                .id("report-" + UUID.randomUUID().toString().substring(0, 8))
                .title(cleanTitle)
                .status(status)
                .originalStatus(status)
                .category(category)
                .location(cleanLocation)
                .shortLocation(shortLoc)
                .dateLabel("Just now")
                .reportedTimeLabel("Reported " + cleanDate + " · Just now")
                .reportedDateISO(cleanDate)
                .shortDescription(shortDesc)
                .fullDescription(cleanDesc)
                .contactEmail(cleanEmail)
                .imageUrl(imageUrl)
                .imageAlt(cleanTitle)
                .userSubmitted(true)
                .build();

        CampusReport saved = repository.save(report);

        // Dispatch non-blocking smart match scan on worker thread
        notificationExecutor.submit(() -> {
            List<CampusReport> potential = smartMatchEngine.findTopMatches(saved, repository.findAll(), 3);
            log.info("Async SmartMatch scan completed for report {}: {} related candidates found.",
                    saved.getId(), potential.size());
        });

        return saved;
    }

    public CampusReport updateStatus(String id, String requestedStatus) {
        CampusReport item = getById(id);
        ReportStatus next = (requestedStatus != null && !requestedStatus.isBlank())
                ? ReportStatus.fromCode(requestedStatus)
                : (item.getStatus() == ReportStatus.RETURNED
                    ? item.getOriginalStatus()
                    : ReportStatus.RETURNED);

        item.setStatus(next);
        return repository.save(item);
    }

    public Map<String, Object> recordHandoffNote(String id, String note) {
        CampusReport item = getById(id);
        String cleanNote = requireText(note, "Handoff note", 500);
        String noteId = "note-" + System.currentTimeMillis();

        notificationExecutor.submit(() ->
                log.info("Queued campus desk handoff notification for report {} -> {}",
                        item.getId(), item.getDeskInfo()));

        return Map.of(
                "id", noteId,
                "reportId", item.getId(),
                "note", cleanNote,
                "createdAt", Instant.now().toString()
        );
    }

    private boolean matchesSearch(CampusReport item, String q) {
        String corpus = (item.getTitle() + " " + item.getLocation() + " " + item.getFullDescription())
                .toLowerCase(Locale.ROOT);
        return corpus.contains(q);
    }

    private String requireText(String value, String fieldName, int maxLen) {
        if (value == null || value.trim().isEmpty()) {
            throw new InvalidReportException(fieldName + " is required.");
        }
        String trimmed = value.trim();
        if (trimmed.length() > maxLen) {
            throw new InvalidReportException(fieldName + " exceeds maximum length of " + maxLen + ".");
        }
        return trimmed;
    }

    private String validateOptionalImageUrl(String raw) {
        if (raw == null || raw.isBlank()) {
            return null;
        }
        String trimmed = raw.trim();
        if (trimmed.length() > 2_200_000) {
            throw new InvalidReportException("Uploaded image exceeds the maximum allowed size.");
        }
        if (trimmed.matches("^data:image/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$")) {
            return trimmed;
        }
        try {
            java.net.URI uri = java.net.URI.create(trimmed);
            String host = uri.getHost() != null ? uri.getHost().toLowerCase(Locale.ROOT) : "";
            boolean isPrivate = host.isEmpty()
                    || host.equals("localhost")
                    || host.equals("127.0.0.1")
                    || host.equals("::1")
                    || host.startsWith("10.")
                    || host.startsWith("192.168.")
                    || host.startsWith("169.254.")
                    || host.matches("^172\\.(1[6-9]|2\\d|3[01])\\..*");
            if ("https".equalsIgnoreCase(uri.getScheme()) && !isPrivate) {
                return trimmed;
            }
        } catch (IllegalArgumentException ignored) {
            // Fall through to validation exception
        }
        throw new InvalidReportException("Invalid image format. Upload a PNG, JPG, or WEBP image.");
    }

    @PreDestroy
    public void shutdownExecutor() {
        notificationExecutor.shutdown();
    }
}
