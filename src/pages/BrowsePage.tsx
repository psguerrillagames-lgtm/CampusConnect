import { useEffect, useMemo, useRef, useState } from 'react';
import { CampusItem, ItemCategory, ReportStatus } from '../types';
import { ReportCard } from '../components/ReportCard';

interface BrowsePageProps {
  items: CampusItem[];
  onSelectItem: (id: string) => void;
  onReportNew: () => void;
}

type StatusFilter = 'all' | ReportStatus;
type CategoryFilter = 'all' | ItemCategory;

export function BrowsePage({ items, onSelectItem, onReportNew }: BrowsePageProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (
        e.key === '/' &&
        document.activeElement !== searchInputRef.current &&
        activeTag !== 'INPUT' &&
        activeTag !== 'TEXTAREA' &&
        activeTag !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.toLowerCase().trim();
    return items.filter((item) => {
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'all' || item.category === categoryFilter;
      const matchesQuery =
        !q ||
        `${item.title} ${item.location} ${item.shortLocation} ${item.shortDescription} ${item.fullDescription}`
          .toLowerCase()
          .includes(q);
      return matchesStatus && matchesCategory && matchesQuery;
    });
  }, [items, query, statusFilter, categoryFilter]);

  const resetFilters = () => {
    setQuery('');
    setStatusFilter('all');
    setCategoryFilter('all');
  };

  const statusTabs: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'lost', label: 'Lost' },
    { value: 'found', label: 'Found' },
    { value: 'returned', label: 'Returned' },
  ];

  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pt-gutter-lg md:pt-gutter-xl pb-gutter-md md:pb-gutter-lg">
        <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] md:tracking-[-0.75px] font-bold text-on-surface">
          <span className="md:hidden">Campus Reports</span>
          <span className="hidden md:inline">Browse Campus Reports</span>
        </h1>
        <p className="hidden md:block font-body text-[15px] leading-[23px] text-on-surface-variant mt-gutter-xs">
          Search by item, building, or press{' '}
          <kbd className="px-1.5 py-0.5 rounded-sm bg-surface-container-low border border-outline-variant font-label text-[13px] font-semibold">
            /
          </kbd>{' '}
          to jump to search.
        </p>
      </section>

      {/* SearchFilter Bar */}
      <section className="md:sticky md:top-[72px] z-30 bg-surface/95 backdrop-blur-md md:border-y border-outline-variant py-gutter-sm md:py-gutter-md">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-gutter-md">
          <label className="cursor-target search-expand relative flex-1 max-w-md rounded-md block">
            <span className="sr-only">Search reports</span>
            <span
              className="material-symbols-outlined absolute left-gutter-md top-3 text-outline text-[20px]"
              aria-hidden="true"
            >
              search
            </span>
            <input
              ref={searchInputRef}
              id="feed-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search MacBook, keys, library, canteen..."
              className="w-full min-h-[44px] pl-11 pr-gutter-md rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-[15px] leading-[23px] focus:border-amber focus:ring-0 focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <div
              className="flex items-center gap-gutter-xs overflow-x-auto pb-1 md:pb-0"
              role="group"
              aria-label="Filter by status"
            >
              {statusTabs.map((tab) => {
                const isActive = statusFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setStatusFilter(tab.value)}
                    aria-pressed={isActive}
                    className={`cursor-target min-h-[44px] px-gutter-md rounded-full font-label text-[13px] leading-[18px] font-semibold transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <label className="sr-only" htmlFor="category-filter">
              Filter by category
            </label>
            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
              className="cursor-target min-h-[44px] pl-gutter-md pr-8 rounded-md bg-surface-container-lowest border border-outline-variant font-label text-[13px] leading-[18px] font-semibold text-on-surface focus:border-amber focus:ring-2 focus:ring-amber/30 focus:outline-none"
            >
              <option value="all">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="id-keys">ID &amp; Keys</option>
              <option value="books-notes">Books &amp; Lab Notes</option>
              <option value="bags-bottles">Bags &amp; Bottles</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </section>

      {/* Responsive Report Cards Grid */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-md md:py-gutter-xl">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-section bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-xl">
            <span className="w-12 h-12 rounded-full bg-surface-container-low text-outline flex items-center justify-center mb-gutter-md">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                search_off
              </span>
            </span>
            <h2 className="font-headline text-[20px] leading-7 font-semibold text-on-surface">
              No matching reports
            </h2>
            <p className="font-body text-[15px] leading-[23px] text-on-surface-variant mt-gutter-xs max-w-md">
              Try clearing your search or switching category filters, or post a new report for this item.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-sm mt-gutter-lg">
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-target min-h-[44px] px-gutter-lg rounded-md bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-primary-container transition-colors"
              >
                Reset filters
              </button>
              <button
                type="button"
                onClick={onReportNew}
                className="cursor-target min-h-[44px] px-gutter-lg rounded-md bg-surface-container-low text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors"
              >
                Report an item
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Mobile Feed Layout matching Mobile___CampusConnect.html */}
            <div className="flex flex-col gap-gutter-md md:hidden">
              {filteredItems.map((item, idx) => (
                <ReportCard
                  key={item.id}
                  item={item}
                  onSelect={onSelectItem}
                  variant={idx === 0 ? 'mobile-featured' : 'mobile-compact'}
                />
              ))}
            </div>

            {/* Desktop / Tablet Grid matching Dashboard___Campus_Feed.html */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
              {filteredItems.map((item) => (
                <ReportCard key={item.id} item={item} onSelect={onSelectItem} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
