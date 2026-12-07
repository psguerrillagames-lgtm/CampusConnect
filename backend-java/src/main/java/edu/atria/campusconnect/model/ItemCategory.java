package edu.atria.campusconnect.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

/**
 * Enum categorizing lost and found items across Atria Institute of Technology.
 */
public enum ItemCategory {
    ELECTRONICS("electronics", "Electronics", "devices"),
    ID_KEYS("id-keys", "ID & Keys", "badge"),
    BOOKS_NOTES("books-notes", "Books & Lab Notes", "menu_book"),
    BAGS_BOTTLES("bags-bottles", "Bags & Bottles", "backpack"),
    OTHER("other", "Other", "inventory_2");

    private final String code;
    private final String displayLabel;
    private final String fallbackIcon;

    ItemCategory(String code, String displayLabel, String fallbackIcon) {
        this.code = code;
        this.displayLabel = displayLabel;
        this.fallbackIcon = fallbackIcon;
    }

    @JsonValue
    public String getCode() {
        return code;
    }

    public String getDisplayLabel() {
        return displayLabel;
    }

    public String getFallbackIcon() {
        return fallbackIcon;
    }

    @JsonCreator
    public static ItemCategory fromCode(String raw) {
        if (raw == null) {
            throw new IllegalArgumentException("Category cannot be null");
        }
        for (ItemCategory category : values()) {
            if (category.code.equalsIgnoreCase(raw.trim())) {
                return category;
            }
        }
        throw new IllegalArgumentException("Unsupported item category: " + raw);
    }
}
