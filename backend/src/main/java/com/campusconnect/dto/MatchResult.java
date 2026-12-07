package com.campusconnect.dto;

import java.util.List;

/**
 * Smart Match result pairing a candidate LOST item with its match score and reasons.
 */
public record MatchResult(
        ItemResponse item,
        int score,
        List<String> reasons) {
}
