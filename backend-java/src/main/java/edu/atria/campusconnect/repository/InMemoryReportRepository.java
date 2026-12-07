package edu.atria.campusconnect.repository;

import edu.atria.campusconnect.model.CampusReport;
import edu.atria.campusconnect.model.ItemCategory;
import edu.atria.campusconnect.model.ReportStatus;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Deque;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedDeque;
import java.util.concurrent.locks.ReadWriteLock;
import java.util.concurrent.locks.ReentrantReadWriteLock;

/**
 * Thread-safe in-memory repository using ConcurrentHashMap,
 * ConcurrentLinkedDeque (for newest-first ordering), and ReentrantReadWriteLock.
 */
@Repository
public class InMemoryReportRepository implements CrudRepository<CampusReport, String> {

    private final Map<String, CampusReport> store = new ConcurrentHashMap<>();
    private final Deque<String> orderedIds = new ConcurrentLinkedDeque<>();
    private final ReadWriteLock lock = new ReentrantReadWriteLock();

    public InMemoryReportRepository() {
        seedInitialCampusData();
    }

    private void seedInitialCampusData() {
        List<CampusReport> seed = List.of(
                CampusReport.builder()
                        .id("macbook-air-m2")
                        .title("Silver MacBook Air M2")
                        .status(ReportStatus.LOST)
                        .originalStatus(ReportStatus.LOST)
                        .category(ItemCategory.ELECTRONICS)
                        .location("Central Library, 2nd Floor")
                        .shortLocation("Central Library")
                        .dateLabel("Today")
                        .reportedTimeLabel("Reported Today · 2:14 PM")
                        .reportedDateISO("2026-12-07")
                        .shortDescription("Left in a navy felt sleeve near the 2nd floor reading tables.")
                        .fullDescription("Left in a navy felt sleeve near the 2nd floor reading tables in the Central Library. Has an Atria Robotics Club sticker on the lid.")
                        .contactEmail("rohan.cs23@atria.edu.in")
                        .deskInfo("Student Welfare Desk · Ground Floor")
                        .fallbackIcon("laptop_mac")
                        .build(),
                CampusReport.builder()
                        .id("sony-wh-1000xm5")
                        .title("Sony WH-1000XM5")
                        .status(ReportStatus.FOUND)
                        .originalStatus(ReportStatus.FOUND)
                        .category(ItemCategory.ELECTRONICS)
                        .location("ASKB Auditorium, Main Entrance")
                        .shortLocation("ASKB Auditorium")
                        .dateLabel("Today")
                        .reportedTimeLabel("Reported Today · 1:30 PM")
                        .reportedDateISO("2026-12-07")
                        .shortDescription("Found outside ASKB Auditorium after the afternoon seminar.")
                        .fullDescription("Matte black Sony WH-1000XM5 wireless headphones in a grey zip hard case found on the seating bench outside ASKB Auditorium.")
                        .contactEmail("ananya.ec24@atria.edu.in")
                        .deskInfo("ASKB Security Desk · Lobby")
                        .fallbackIcon("headphones")
                        .build(),
                CampusReport.builder()
                        .id("two-wheeler-keys-id")
                        .title("Two-Wheeler Keys & ID")
                        .status(ReportStatus.FOUND)
                        .originalStatus(ReportStatus.FOUND)
                        .category(ItemCategory.ID_KEYS)
                        .location("Main Canteen Billing Counter")
                        .shortLocation("Main Canteen")
                        .dateLabel("Yesterday")
                        .reportedTimeLabel("Reported Yesterday · 4:45 PM")
                        .reportedDateISO("2026-12-06")
                        .shortDescription("Navy lanyard with bike key and student ID handed in at the counter.")
                        .fullDescription("Navy Atria lanyard with a Honda two-wheeler key, brass hostel key, and student ID card (CSE department). Safely deposited at the Main Canteen billing counter.")
                        .contactEmail("canteen.desk@atria.edu.in")
                        .deskInfo("Main Canteen Counter · Block A")
                        .fallbackIcon("key")
                        .build(),
                CampusReport.builder()
                        .id("casio-fx-991ex")
                        .title("Casio fx-991EX Calculator")
                        .status(ReportStatus.RETURNED)
                        .originalStatus(ReportStatus.FOUND)
                        .category(ItemCategory.ELECTRONICS)
                        .location("Mechanical Block, Lab 2")
                        .shortLocation("Mechanical Block")
                        .dateLabel("3d ago")
                        .reportedTimeLabel("Reported 3d ago · 3:10 PM")
                        .reportedDateISO("2026-12-04")
                        .shortDescription("Returned to owner after verification at the Mechanical Block desk.")
                        .fullDescription("Casio fx-991EX ClassWiz scientific calculator found at the Thermodynamics lab bench and verified via USN label.")
                        .contactEmail("mech.desk@atria.edu.in")
                        .deskInfo("Mechanical Block Desk · Ground Floor")
                        .fallbackIcon("calculate")
                        .build()
        );

        for (CampusReport report : seed) {
            store.put(report.getId(), report);
            orderedIds.addLast(report.getId());
        }
    }

    @Override
    public List<CampusReport> findAll() {
        lock.readLock().lock();
        try {
            List<CampusReport> results = new ArrayList<>(orderedIds.size());
            for (String id : orderedIds) {
                CampusReport item = store.get(id);
                if (item != null) {
                    results.add(item);
                }
            }
            return Collections.unmodifiableList(results);
        } finally {
            lock.readLock().unlock();
        }
    }

    @Override
    public Optional<CampusReport> findById(String id) {
        lock.readLock().lock();
        try {
            return Optional.ofNullable(store.get(id));
        } finally {
            lock.readLock().unlock();
        }
    }

    @Override
    public CampusReport save(CampusReport entity) {
        lock.writeLock().lock();
        try {
            boolean isNew = !store.containsKey(entity.getId());
            store.put(entity.getId(), entity);
            if (isNew) {
                orderedIds.addFirst(entity.getId());
            }
            return entity;
        } finally {
            lock.writeLock().unlock();
        }
    }

    @Override
    public boolean deleteById(String id) {
        lock.writeLock().lock();
        try {
            orderedIds.remove(id);
            return store.remove(id) != null;
        } finally {
            lock.writeLock().unlock();
        }
    }
}
