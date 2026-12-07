import { useEffect, useState } from 'react';
import { ATRIA_LOGO_URL } from '../data/campusItems';
import { AppView } from '../types';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export function Navbar({ currentView, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { view: AppView; label: string }[] = [
    { view: 'home', label: 'Home' },
    { view: 'browse', label: 'Browse' },
    { view: 'report', label: 'Report' },
    { view: 'my-reports', label: 'My Reports' },
  ];

  return (
    <header
      id="top-nav"
      className={`sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-outline-variant transition-all duration-200 ease-out ${
        scrolled ? 'nav-scrolled' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-[56px] md:h-[72px] flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cursor-target inline-flex items-center gap-gutter-sm min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm px-1 text-left shrink-0"
        >
          <img
            src={ATRIA_LOGO_URL}
            alt="Atria Institute of Technology Bengaluru logo"
            referrerPolicy="no-referrer"
            className="h-9 md:h-10 w-auto object-contain bg-surface-container-lowest rounded-sm px-1.5 py-0.5 border border-outline-variant shrink-0"
          />
          <span className="inline-flex items-center gap-gutter-xs pl-gutter-xs border-l border-outline-variant">
            <span className="font-headline text-[15px] md:text-[17px] leading-6 font-semibold tracking-[-0.1px] text-on-surface whitespace-nowrap">
              CampusConnect
            </span>
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-lg relative"
        >
          {navItems.map((item) => {
            const isActive =
              currentView === item.view ||
              (item.view === 'browse' && currentView === 'details');
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                aria-current={isActive ? 'page' : undefined}
                className={`cursor-target relative min-h-[44px] inline-flex items-center px-gutter-sm font-label text-[14px] leading-5 font-semibold transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-amber rounded-full transition-transform duration-200 ease-out" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {currentView === 'report' ? (
            <button
              type="button"
              onClick={() => onNavigate('browse')}
              className="cursor-target min-h-[44px] inline-flex items-center gap-1 px-gutter-sm font-label text-[13px] md:text-[14px] font-semibold text-on-surface-variant hover:text-on-surface rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Browse reports</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('report')}
              className="cursor-target inline-flex items-center justify-center gap-1.5 min-h-[40px] md:min-h-[44px] px-gutter-md md:px-gutter-lg rounded-md bg-atria-red text-on-atria-red shadow-md hover:bg-atria-red-hover hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 shrink-0 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                add_circle
              </span>
              <span className="font-label text-[13px] md:text-[14px] font-semibold whitespace-nowrap">
                <span className="md:hidden">Report</span>
                <span className="hidden md:inline">Report an item</span>
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
