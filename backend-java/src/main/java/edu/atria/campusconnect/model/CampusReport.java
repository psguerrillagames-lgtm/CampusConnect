package edu.atria.campusconnect.model;

import java.util.Objects;

/**
 * Core Domain Model for a CampusConnect report.
 * Demonstrates Java Encapsulation, Immutability for identity fields,
 * and the Builder Design Pattern.
 */
public class CampusReport {
    private final String id;
    private final String title;
    private ReportStatus status;
    private final ReportStatus originalStatus;
    private final ItemCategory category;
    private final String location;
    private final String shortLocation;
    private final String dateLabel;
    private final String reportedTimeLabel;
    private final String reportedDateISO;
    private final String shortDescription;
    private final String fullDescription;
    private final String contactEmail;
    private final String deskInfo;
    private final String imageUrl;
    private final String imageAlt;
    private final String fallbackIcon;
    private final boolean userSubmitted;

    private CampusReport(Builder builder) {
        this.id = Objects.requireNonNull(builder.id, "id is required");
        this.title = Objects.requireNonNull(builder.title, "title is required");
        this.status = Objects.requireNonNull(builder.status, "status is required");
        this.originalStatus = builder.originalStatus != null ? builder.originalStatus : builder.status;
        this.category = Objects.requireNonNull(builder.category, "category is required");
        this.location = Objects.requireNonNull(builder.location, "location is required");
        this.shortLocation = builder.shortLocation;
        this.dateLabel = builder.dateLabel;
        this.reportedTimeLabel = builder.reportedTimeLabel;
        this.reportedDateISO = builder.reportedDateISO;
        this.shortDescription = builder.shortDescription;
        this.fullDescription = builder.fullDescription;
        this.contactEmail = builder.contactEmail;
        this.deskInfo = builder.deskInfo;
        this.imageUrl = builder.imageUrl;
        this.imageAlt = builder.imageAlt;
        this.fallbackIcon = builder.fallbackIcon != null
                ? builder.fallbackIcon
                : builder.category.getFallbackIcon();
        this.userSubmitted = builder.userSubmitted;
    }

    public String getId() { return id; }
    public String getTitle() { return title; }
    public ReportStatus getStatus() { return status; }
    public ReportStatus getOriginalStatus() { return originalStatus; }
    public ItemCategory getCategory() { return category; }
    public String getLocation() { return location; }
    public String getShortLocation() { return shortLocation; }
    public String getDateLabel() { return dateLabel; }
    public String getReportedTimeLabel() { return reportedTimeLabel; }
    public String getReportedDateISO() { return reportedDateISO; }
    public String getShortDescription() { return shortDescription; }
    public String getFullDescription() { return fullDescription; }
    public String getContactEmail() { return contactEmail; }
    public String getDeskInfo() { return deskInfo; }
    public String getImageUrl() { return imageUrl; }
    public String getImageAlt() { return imageAlt; }
    public String getFallbackIcon() { return fallbackIcon; }
    public boolean isUserSubmitted() { return userSubmitted; }

    public void setStatus(ReportStatus nextStatus) {
        if (!this.status.canTransitionTo(nextStatus, this.originalStatus)) {
            throw new IllegalStateException(
                    "Invalid status transition from " + this.status + " to " + nextStatus);
        }
        this.status = nextStatus;
    }

    public static Builder builder() {
        return new Builder();
    }

    public static final class Builder {
        private String id;
        private String title;
        private ReportStatus status;
        private ReportStatus originalStatus;
        private ItemCategory category;
        private String location;
        private String shortLocation;
        private String dateLabel = "Just now";
        private String reportedTimeLabel;
        private String reportedDateISO;
        private String shortDescription;
        private String fullDescription;
        private String contactEmail;
        private String deskInfo = "Student Welfare Desk · Ground Floor";
        private String imageUrl;
        private String imageAlt;
        private String fallbackIcon;
        private boolean userSubmitted;

        public Builder id(String id) { this.id = id; return this; }
        public Builder title(String title) { this.title = title; return this; }
        public Builder status(ReportStatus status) { this.status = status; return this; }
        public Builder originalStatus(ReportStatus originalStatus) { this.originalStatus = originalStatus; return this; }
        public Builder category(ItemCategory category) { this.category = category; return this; }
        public Builder location(String location) { this.location = location; return this; }
        public Builder shortLocation(String shortLocation) { this.shortLocation = shortLocation; return this; }
        public Builder dateLabel(String dateLabel) { this.dateLabel = dateLabel; return this; }
        public Builder reportedTimeLabel(String reportedTimeLabel) { this.reportedTimeLabel = reportedTimeLabel; return this; }
        public Builder reportedDateISO(String reportedDateISO) { this.reportedDateISO = reportedDateISO; return this; }
        public Builder shortDescription(String shortDescription) { this.shortDescription = shortDescription; return this; }
        public Builder fullDescription(String fullDescription) { this.fullDescription = fullDescription; return this; }
        public Builder contactEmail(String contactEmail) { this.contactEmail = contactEmail; return this; }
        public Builder deskInfo(String deskInfo) { this.deskInfo = deskInfo; return this; }
        public Builder imageUrl(String imageUrl) { this.imageUrl = imageUrl; return this; }
        public Builder imageAlt(String imageAlt) { this.imageAlt = imageAlt; return this; }
        public Builder fallbackIcon(String fallbackIcon) { this.fallbackIcon = fallbackIcon; return this; }
        public Builder userSubmitted(boolean userSubmitted) { this.userSubmitted = userSubmitted; return this; }

        public CampusReport build() {
            return new CampusReport(this);
        }
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof CampusReport other)) return false;
        return Objects.equals(id, other.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
