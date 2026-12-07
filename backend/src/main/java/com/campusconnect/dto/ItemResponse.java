package com.campusconnect.dto;

import com.campusconnect.model.Item;
import com.campusconnect.model.ItemStatus;
import com.campusconnect.model.ItemType;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Read-only API representation of an Item report.
 */
public record ItemResponse(
        Long id,
        String title,
        String description,
        String category,
        String location,
        LocalDate dateReported,
        String contactEmail,
        ItemType itemType,
        ItemStatus status,
        LocalDateTime createdAt) {

    /**
     * Maps a JPA Item entity to an API response DTO.
     */
    public static ItemResponse fromEntity(Item item) {
        return new ItemResponse(
                item.getId(),
                item.getTitle(),
                item.getDescription(),
                item.getCategory(),
                item.getLocation(),
                item.getDateReported(),
                item.getContactEmail(),
                item.getItemType(),
                item.getStatus(),
                item.getCreatedAt());
    }
}
