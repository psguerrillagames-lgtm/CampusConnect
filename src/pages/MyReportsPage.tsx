import { CampusItem } from '../types';
import { ReportCard } from '../components/ReportCard';

interface MyReportsPageProps {
  items: CampusItem[];
  onSelectItem: (id: string) => void;
  onReportNew: () => void;
  onBrowseAll: () => void;
}

export function MyReportsPage({
  items,
  onSelectItem,
  onReportNew,
  onBrowseAll,
}: MyReportsPageProps) {
  const myItems = items.filter((item) => item.isUserSubmitted);

  return (
    <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl animate-page-enter">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <div>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] md:tracking-[-0.75px] font-bold text-on-surface">
            My Reports
          </h1>
          <p className="font-body text-[15px] leading-[23px] text-on-surface-variant mt-gutter-xs">
            Lost or found items you submitted from this browser.
          </p>
        </div>
        <button
          type="button"
          onClick={onReportNew}
          className="cursor-target min-h-[44px] inline-flex items-center gap-1.5 px-gutter-lg rounded-md bg-atria-red text-on-atria-red shadow-sm hover:bg-atria-red-hover font-label text-[14px] font-semibold transition-colors whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add_circle
          </span>
          <span>Report an item</span>
        </button>
      </div>

      {myItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-section bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-xl">
          <span className="w-12 h-12 rounded-full bg-surface-container-low text-outline flex items-center justify-center mb-gutter-md">
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              folder_shared
            </span>
          </span>
          <h2 className="font-headline text-[20px] leading-7 font-semibold text-on-surface">
            No submitted reports yet
          </h2>
          <p className="font-body text-[15px] leading-[23px] text-on-surface-variant mt-gutter-xs max-w-md">
            Reports you submit will appear here for quick status updates and handoff tracking.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm mt-gutter-lg">
            <button
              type="button"
              onClick={onReportNew}
              className="cursor-target min-h-[44px] px-gutter-lg rounded-md bg-atria-red text-on-atria-red font-label text-[14px] font-semibold hover:bg-atria-red-hover transition-colors whitespace-nowrap"
            >
              Submit a report
            </button>
            <button
              type="button"
              onClick={onBrowseAll}
              className="cursor-target min-h-[44px] px-gutter-lg rounded-md bg-surface-container-low text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors whitespace-nowrap"
            >
              Browse campus feed
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
          {myItems.map((item) => (
            <ReportCard key={item.id} item={item} onSelect={onSelectItem} />
          ))}
        </div>
      )}
    </div>
  );
}
