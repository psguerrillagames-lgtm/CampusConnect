package com.campusconnect.dto;

import com.campusconnect.model.ItemStatus;
import jakarta.validation.constraints.NotNull;

/**
 * Request payload for updating an item's status.
 */
public class StatusUpdateRequest {

    @NotNull(message = "Status is required (OPEN or RETURNED)")
    private ItemStatus status;

    public ItemStatus getStatus() {
        return status;
    }

    public void setStatus(ItemStatus status) {
        this.status = status;
    }
}
