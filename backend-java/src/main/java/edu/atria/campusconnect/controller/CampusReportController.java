package edu.atria.campusconnect.controller;

import edu.atria.campusconnect.model.CampusReport;
import edu.atria.campusconnect.service.CampusReportService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Spring Boot REST Controller exposing the CampusConnect API.
 * Matches the exact JSON contract consumed by the React frontend.
 */
@RestController
@RequestMapping("/api")
public class CampusReportController {

    private final CampusReportService reportService;

    public CampusReportController(CampusReportService reportService) {
        this.reportService = reportService;
    }

    public record CreateReportRequest(
            String title,
            String status,
            String category,
            String location,
            String reportedDateISO,
            String description,
            String contactEmail,
            String imageUrl
    ) {}

    public record UpdateStatusRequest(String status) {}

    public record HandoffRequest(String note) {}

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "ok", "service", "atria-campusconnect-java-api");
    }

    @GetMapping("/reports")
    public Map<String, Object> listReports(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String q) {
        List<CampusReport> items = reportService.listReports(status, category, q);
        return Map.of("items", items, "total", items.size());
    }

    @GetMapping("/reports/{id}")
    public CampusReport getReport(@PathVariable String id) {
        return reportService.getById(id);
    }

    @GetMapping("/reports/{id}/matches")
    public Map<String, Object> getSmartMatches(@PathVariable String id) {
        return Map.of("matches", reportService.getSmartMatches(id));
    }

    @PostMapping("/reports")
    public ResponseEntity<CampusReport> createReport(@RequestBody CreateReportRequest req) {
        CampusReport created = reportService.createReport(
                req.title(),
                req.status(),
                req.category(),
                req.location(),
                req.reportedDateISO(),
                req.description(),
                req.contactEmail(),
                req.imageUrl()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PatchMapping("/reports/{id}/status")
    public CampusReport updateStatus(
            @PathVariable String id,
            @RequestBody(required = false) UpdateStatusRequest req) {
        String requested = req != null ? req.status() : null;
        return reportService.updateStatus(id, requested);
    }

    @PostMapping("/reports/{id}/handoff")
    public ResponseEntity<Map<String, Object>> submitHandoff(
            @PathVariable String id,
            @RequestBody HandoffRequest req) {
        Map<String, Object> saved = reportService.recordHandoffNote(
                id, req != null ? req.note() : null
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
