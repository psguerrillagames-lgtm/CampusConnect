package com.campusconnect.service;

import com.campusconnect.dto.ItemRequest;
import com.campusconnect.dto.ItemResponse;
import com.campusconnect.exception.ResourceNotFoundException;
import com.campusconnect.model.Item;
import com.campusconnect.model.ItemStatus;
import com.campusconnect.model.ItemType;
import com.campusconnect.repository.ItemRepository;
import jakarta.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Business logic for creating, querying, updating, and removing campus item reports.
 */
@Service
public class ItemService {

    private static final Sort NEWEST_FIRST = Sort.by(
            Sort.Order.desc("createdAt"),
            Sort.Order.desc("id"));

    private final ItemRepository itemRepository;

    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    @Transactional
    public ItemResponse createItem(ItemRequest request) {
        Item item = new Item(
                request.getTitle().trim(),
                request.getDescription().trim(),
                request.getCategory().trim(),
                request.getLocation().trim(),
                request.getDateReported(),
                request.getContactEmail().trim(),
                request.getItemType(),
                ItemStatus.OPEN);
        Item saved = itemRepository.save(item);
        return ItemResponse.fromEntity(saved);
    }

    @Transactional(readOnly = true)
    public List<ItemResponse> getItems(ItemType type, String category, ItemStatus status) {
        Specification<Item> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (type != null) {
                predicates.add(cb.equal(root.get("itemType"), type));
            }
            if (category != null && !category.isBlank()) {
                predicates.add(cb.equal(cb.lower(root.get("category")), category.trim().toLowerCase()));
            }
            if (status != null) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return itemRepository.findAll(spec, NEWEST_FIRST)
                .stream()
                .map(ItemResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public ItemResponse getItemById(Long id) {
        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Item not found with id: " + id));
        return ItemResponse.fromEntity(item);
    }

    @Transactional(readOnly = true)
    public List<ItemResponse> searchItems(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return getItems(null, null, null);
        }
        return itemRepository.searchByKeyword(keyword.trim(), NEWEST_FIRST)
                .stream()
                .map(ItemResponse::fromEntity)
                .toList();
    }

    @Transactional
    public ItemResponse updateStatus(Long id, ItemStatus newStatus) {
        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Item not found with id: " + id));
        item.setStatus(newStatus);
        Item updated = itemRepository.save(item);
        return ItemResponse.fromEntity(updated);
    }

    @Transactional
    public void deleteItem(Long id) {
        if (!itemRepository.existsById(id)) {
            throw new ResourceNotFoundException("Item not found with id: " + id);
        }
        itemRepository.deleteById(id);
    }
}
