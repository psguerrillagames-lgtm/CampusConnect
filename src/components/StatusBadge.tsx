import { ReportStatus } from '../types';

interface StatusBadgeProps {
  status: ReportStatus;
  compact?: boolean;
  className?: string;
}

export function StatusBadge({ status, compact = false, className = '' }: StatusBadgeProps) {
  if (status === 'lost') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-lost-container text-on-lost-container ${
          compact ? 'px-2 py-0.5 text-[12px] leading-4' : 'px-gutter-sm py-1 text-[13px] leading-[18px]'
        } font-label font-semibold transition-colors duration-200 ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-lost" aria-hidden="true" />
        <span>Lost</span>
      </span>
    );
  }

  if (status === 'found') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-found-container text-on-found-container ${
          compact ? 'px-2 py-0.5 text-[12px] leading-4' : 'px-gutter-sm py-1 text-[13px] leading-[18px]'
        } font-label font-semibold transition-colors duration-200 ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-found" aria-hidden="true" />
        <span>Found</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-claimed-container text-on-claimed-container ${
        compact ? 'px-2 py-0.5 text-[12px] leading-4' : 'px-gutter-sm py-1 text-[13px] leading-[18px]'
      } font-label font-semibold transition-colors duration-200 ${className}`}
    >
      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
        check_circle
      </span>
      <span>Returned</span>
    </span>
  );
}
