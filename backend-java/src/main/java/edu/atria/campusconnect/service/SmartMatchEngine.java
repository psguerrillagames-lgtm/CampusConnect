package edu.atria.campusconnect.service;

import edu.atria.campusconnect.model.CampusReport;
import edu.atria.campusconnect.model.ReportStatus;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Smart Match Engine demonstrating Java Streams API, Lambda expressions,
 * Collectors, and weighted multi-factor scoring for lost-and-found pairing.
 */
@Component
public class SmartMatchEngine {

    private record ScoredMatch(CampusReport report, int score) {}

    public List<CampusReport> findTopMatches(
            CampusReport target,
            List<CampusReport> allReports,
            int limit) {

        Set<String> targetTokens = tokenize(
                target.getTitle() + " " + target.getLocation() + " " + target.getShortDescription()
        );

        return allReports.stream()
                .filter(candidate -> !candidate.getId().equals(target.getId()))
                .map(candidate -> new ScoredMatch(candidate, computeScore(target, candidate, targetTokens)))
                .sorted(Comparator.comparingInt(ScoredMatch::score).reversed())
                .limit(limit)
                .map(ScoredMatch::report)
                .toList();
    }

    private int computeScore(CampusReport target, CampusReport candidate, Set<String> targetTokens) {
        int score = 0;

        // Category match carries highest base signal
        if (target.getCategory() == candidate.getCategory()) {
            score += 4;
        }

        // Opposite active status (LOST <-> FOUND) boosts match priority
        if (target.getStatus() != ReportStatus.RETURNED
                && candidate.getStatus() != ReportStatus.RETURNED
                && target.getStatus() != candidate.getStatus()) {
            score += 3;
        }

        // Shared location / item keyword tokens
        Set<String> candidateTokens = tokenize(
                candidate.getTitle() + " " + candidate.getLocation() + " " + candidate.getShortDescription()
        );
        long overlap = candidateTokens.stream()
                .filter(targetTokens::contains)
                .count();

        return score + (int) overlap;
    }

    private Set<String> tokenize(String raw) {
        if (raw == null || raw.isBlank()) {
            return Set.of();
        }
        return Arrays.stream(raw.toLowerCase().split("\\W+"))
                .filter(token -> token.length() > 3)
                .collect(Collectors.toSet());
    }
}
