import { useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { INITIAL_CAMPUS_ITEMS } from './data/campusItems';
import { BrowsePage } from './pages/BrowsePage';
import { HomePage } from './pages/HomePage';
import { ItemDetailsPage } from './pages/ItemDetailsPage';
import { MyReportsPage } from './pages/MyReportsPage';
import { ReportPage } from './pages/ReportPage';
import {
  createCampusReport,
  fetchCampusReports,
  toggleReportStatus,
} from './api/reportsApi';
import { AppView, CampusItem } from './types';

const STORAGE_KEY = 'atria_campusconnect_items_v1';

function loadInitialItems(): CampusItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CAMPUS_ITEMS;
    const parsed = JSON.parse(raw) as CampusItem[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback to initial seed data
  }
  return INITIAL_CAMPUS_ITEMS;
}

export default function App() {
  const [items, setItems] = useState<CampusItem[]>(loadInitialItems);
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedItemId, setSelectedItemId] = useState<string>(
    INITIAL_CAMPUS_ITEMS[0].id
  );

  useEffect(() => {
    let cancelled = false;
    fetchCampusReports()
      .then((serverItems) => {
        if (!cancelled && serverItems.length > 0) {
          setItems(serverItems);
        }
      })
      .catch(() => {
        // Keep local fallback items if API is unavailable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectItem = (id: string) => {
    setSelectedItemId(id);
    setCurrentView('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleReturned = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus =
          item.status === 'returned' ? item.originalStatus : 'returned';
        return { ...item, status: nextStatus };
      })
    );
    toggleReportStatus(id)
      .then((updated) => {
        setItems((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item))
        );
      })
      .catch(() => {
        // Keep optimistic UI state
      });
  };

  const handleSubmitReport = async (newItem: CampusItem): Promise<string> => {
    try {
      const created = await createCampusReport({
        title: newItem.title,
        status: newItem.originalStatus,
        category: newItem.category,
        location: newItem.location,
        reportedDateISO: newItem.reportedDateISO,
        description: newItem.fullDescription,
        contactEmail: newItem.contactEmail,
        imageUrl: newItem.imageUrl,
      });
      setItems((prev) => [created, ...prev]);
      setSelectedItemId(created.id);
      return created.id;
    } catch {
      setItems((prev) => [newItem, ...prev]);
      setSelectedItemId(newItem.id);
      return newItem.id;
    }
  };

  const activeItem =
    items.find((item) => item.id === selectedItemId) || items[0];

  return (
    <div className="min-h-screen flex flex-col pb-[60px] md:pb-0 bg-surface text-on-surface">
      <CustomCursor />

      <Navbar currentView={currentView} onNavigate={navigateTo} />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            items={items}
            onNavigate={navigateTo}
            onSelectItem={handleSelectItem}
          />
        )}

        {currentView === 'browse' && (
          <BrowsePage
            items={items}
            onSelectItem={handleSelectItem}
            onReportNew={() => navigateTo('report')}
          />
        )}

        {currentView === 'details' && activeItem && (
          <ItemDetailsPage
            key={activeItem.id}
            item={activeItem}
            allItems={items}
            onBack={() => navigateTo('browse')}
            onSelectItem={handleSelectItem}
            onToggleReturned={handleToggleReturned}
          />
        )}

        {currentView === 'report' && (
          <ReportPage
            onSubmitReport={handleSubmitReport}
            onBrowseReports={() => navigateTo('browse')}
            onViewCreatedItem={handleSelectItem}
          />
        )}

        {currentView === 'my-reports' && (
          <MyReportsPage
            items={items}
            onSelectItem={handleSelectItem}
            onReportNew={() => navigateTo('report')}
            onBrowseAll={() => navigateTo('browse')}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <MobileBottomNav currentView={currentView} onNavigate={navigateTo} />
    </div>
  );
}
