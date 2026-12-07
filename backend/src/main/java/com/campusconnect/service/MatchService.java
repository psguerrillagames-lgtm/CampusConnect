package com.campusconnect.service;

import com.campusconnect.dto.ItemResponse;
import com.campusconnect.dto.MatchResult;
import com.campusconnect.exception.BadRequestException;
import com.campusconnect.exception.ResourceNotFoundException;
import com.campusconnect.model.Item;
import com.campusconnect.model.ItemStatus;
import com.campusconnect.model.ItemType;
import com.campusconnect.repository.ItemRepository;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Computes Smart Match candidates for FOUND reports against OPEN LOST reports.
 */
@Service
public class MatchService {

    private static final int MAX_RESULTS = 5;

    private final ItemRepository itemRepository;

    public MatchService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    @Transactional(readOnly = true)
    public List<MatchResult> findMatches(Long foundItemId) {
        Item foundItem = itemRepository.findById(foundItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Item not found with id: " + foundItemId));

        if (foundItem.getItemType() != ItemType.FOUND) {
            throw new BadRequestException("Smart matching is only supported for FOUND items");
        }

        List<Item> openLostItems = itemRepository.findByItemTypeAndStatusOrderByCreatedAtDescIdDesc(
                ItemType.LOST,
                ItemStatus.OPEN);

        return openLostItems.stream()
                .map(lost -> scoreCandidate(foundItem, lost))
                .filter(match -> match.score() > 0)
                .sorted(Comparator.comparingInt(MatchResult::score).reversed())
                .limit(MAX_RESULTS)
                .toList();
    }

    /**
     * Scores a single OPEN LOST item against a FOUND item using category, location, and date proximity.
     */
    MatchResult scoreCandidate(Item foundItem, Item lostItem) {
        int score = 0;
        List<String> reasons = new ArrayList<>();

        String foundCategory = normalize(foundItem.getCategory());
        String lostCategory = normalize(lostItem.getCategory());
        if (!foundCategory.isEmpty() && foundCategory.equals(lostCategory)) {
            score += 40;
            reasons.add("Same category");
        }

        String foundLocation = normalize(foundItem.getLocation());
        String lostLocation = normalize(lostItem.getLocation());
        if (!foundLocation.isEmpty() && !lostLocation.isEmpty()
                && (foundLocation.contains(lostLocation) || lostLocation.contains(foundLocation))) {
            score += 35;
            reasons.add(foundLocation.equals(lostLocation) ? "Same location" : "Similar location");
        }

        if (foundItem.getDateReported() != null && lostItem.getDateReported() != null) {
            long daysApart = Math.abs(ChronoUnit.DAYS.between(
                    foundItem.getDateReported(),
                    lostItem.getDateReported()));
            if (daysApart <= 1) {
                score += 25;
                reasons.add(daysApart == 0 ? "Reported same day" : "Reported 1 day apart");
            } else if (daysApart <= 3) {
                score += 15;
                reasons.add("Reported " + daysApart + " days apart");
            } else if (daysApart <= 7) {
                score += 5;
                reasons.add("Reported " + daysApart + " days apart");
            }
        }

        return new MatchResult(ItemResponse.fromEntity(lostItem), score, List.copyOf(reasons));
    }

    private static String normalize(String value) {
        return value == null ? "" : value.trim().toLowerCase(Locale.ROOT);
    }
}
