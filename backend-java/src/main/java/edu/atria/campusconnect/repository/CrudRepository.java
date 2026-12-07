package edu.atria.campusconnect.repository;

import java.util.List;
import java.util.Optional;

/**
 * Generic Repository interface demonstrating Java Generics and Abstraction.
 * Allows swapping the in-memory store for a JDBC/JPA database implementation
 * without changing Service or Controller code.
 */
public interface CrudRepository<T, ID> {
    List<T> findAll();
    Optional<T> findById(ID id);
    T save(T entity);
    boolean deleteById(ID id);
}
