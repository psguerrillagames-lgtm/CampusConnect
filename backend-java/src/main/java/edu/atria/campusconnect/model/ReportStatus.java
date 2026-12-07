package edu.atria.campusconnect.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

/**
 * Enum representing the lifecycle states of a campus lost-and-found report.
 * Demonstrates Java enums with behavior and safe state-transition validation.
 */
public enum ReportStatus {
    LOST("lost"),
    FOUND("found"),
    RETURNED("returned");

    private final String code;

    ReportStatus(String code) {
        this.code = code;
    }

    @JsonValue
    public String getCode() {
        return code;
    }

    public boolean canTransitionTo(ReportStatus next, ReportStatus originalStatus) {
        if (next == null) {
            return false;
        }
        if (this == RETURNED) {
            return next == originalStatus;
        }
        return next == RETURNED || next == this;
    }

    @JsonCreator
    public static ReportStatus fromCode(String raw) {
        if (raw == null) {
            throw new IllegalArgumentException("Status cannot be null");
        }
        for (ReportStatus status : values()) {
            if (status.code.equalsIgnoreCase(raw.trim())) {
                return status;
            }
        }
        throw new IllegalArgumentException("Unsupported report status: " + raw);
    }
}
