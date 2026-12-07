# Atria CampusConnect — Java Spring Boot Backend

This directory contains the Java 17 + Spring Boot 3 backend for the **CampusConnect** mini project. It implements the exact same REST API contract (`/api/reports`, `/api/reports/{id}/matches`, `/api/reports/{id}/status`, `/api/reports/{id}/handoff`) used by the React frontend.

## Java Concepts Demonstrated

| Concept | File | Implementation Details |
| :--- | :--- | :--- |
| **Encapsulation & Builder Pattern** | `model/CampusReport.java` | Private final fields, validated state mutation, fluent `CampusReport.builder()` |
| **Enums with Behavior** | `model/ReportStatus.java`, `model/ItemCategory.java` | Domain enums with `canTransitionTo(...)` state-machine validation and JSON mapping |
| **Generics & Interfaces** | `repository/CrudRepository.java` | Generic `CrudRepository<T, ID>` decoupling persistence from business logic |
| **Concurrency & Collections** | `repository/InMemoryReportRepository.java` | `ConcurrentHashMap`, `ConcurrentLinkedDeque`, and `ReentrantReadWriteLock` |
| **Java 17 Records, Streams & Lambdas** | `service/SmartMatchEngine.java` | Multi-factor lost-and-found smart matching using Streams, `Comparator`, and `Set` token overlap |
| **Multithreading (`ExecutorService`)** | `service/CampusReportService.java` | Asynchronous background worker pool for smart-match scanning & campus desk handoff notifications |
| **Custom Exceptions & Advice** | `exception/GlobalExceptionHandler.java` | `ReportNotFoundException`, `InvalidReportException`, and centralized `@RestControllerAdvice` |
| **RESTful Web Architecture** | `controller/CampusReportController.java` | Layered Controller → Service → Repository pattern with HTTP status semantics |

## Running Locally (Java 17 + Maven)

```bash
cd backend-java
mvn spring-boot:run
```

The Java API starts on `http://localhost:8080/api/reports`.
