import { AppView } from '../types';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-on-surface-variant">
        <p className="font-body text-[15px] leading-[23px]">
          Atria Institute of Technology · CampusConnect · Anand Nagar, Bengaluru
        </p>
        <div className="flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => onNavigate('browse')}
            className="cursor-target font-label text-[13px] font-semibold hover:text-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm px-1 py-1 whitespace-nowrap"
          >
            Browse Reports
          </button>
          <button
            type="button"
            onClick={() => onNavigate('report')}
            className="cursor-target font-label text-[13px] font-semibold hover:text-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm px-1 py-1 whitespace-nowrap"
          >
            Report an Item
          </button>
          <button
            type="button"
            onClick={() => onNavigate('my-reports')}
            className="cursor-target font-label text-[13px] font-semibold hover:text-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm px-1 py-1 whitespace-nowrap"
          >
            My Reports
          </button>
        </div>
      </div>
    </footer>
  );
}
