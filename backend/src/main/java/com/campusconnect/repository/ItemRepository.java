package com.campusconnect.repository;

import com.campusconnect.model.Item;
import com.campusconnect.model.ItemStatus;
import com.campusconnect.model.ItemType;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Persistence interface for campus lost and found item reports.
 */
@Repository
public interface ItemRepository extends JpaRepository<Item, Long>, JpaSpecificationExecutor<Item> {

    List<Item> findByItemTypeAndStatusOrderByCreatedAtDescIdDesc(ItemType itemType, ItemStatus status);

    @Query("""
            SELECT i FROM Item i
            WHERE LOWER(i.title) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(i.category) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(i.location) LIKE LOWER(CONCAT('%', :keyword, '%'))
            """)
    List<Item> searchByKeyword(@Param("keyword") String keyword, Sort sort);
}
