import { AppView } from '../types';

interface MobileBottomNavProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export function MobileBottomNav({ currentView, onNavigate }: MobileBottomNavProps) {
  const tabs: { view: AppView; label: string; icon: string }[] = [
    { view: 'home', label: 'Home', icon: 'home' },
    { view: 'browse', label: 'Browse', icon: 'search' },
    { view: 'report', label: 'Report', icon: 'add_circle' },
    { view: 'my-reports', label: 'My Reports', icon: 'folder_shared' },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant h-[60px] px-gutter-sm grid grid-cols-4 items-center"
    >
      {tabs.map((tab) => {
        const isActive =
          currentView === tab.view ||
          (tab.view === 'browse' && currentView === 'details');
        return (
          <button
            key={tab.view}
            type="button"
            onClick={() => onNavigate(tab.view)}
            aria-current={isActive ? 'page' : undefined}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm ${
              isActive
                ? 'text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              {tab.icon}
            </span>
            <span className="font-label text-[11px] leading-4 font-semibold tracking-[0.2px] whitespace-nowrap">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
