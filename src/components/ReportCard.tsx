import { CampusItem } from '../types';
import { ResilientImage } from './ResilientImage';
import { StatusBadge } from './StatusBadge';

interface ReportCardProps {
  item: CampusItem;
  onSelect: (id: string) => void;
  variant?: 'default' | 'mobile-featured' | 'mobile-compact';
}

export function ReportCard({
  item,
  onSelect,
  variant = 'default',
}: ReportCardProps) {
  const isReturned = item.status === 'returned';

  if (variant === 'mobile-compact') {
    return (
      <button
        type="button"
        onClick={() => onSelect(item.id)}
        className={`w-full text-left bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden shadow-sm flex gap-gutter-md p-gutter-sm items-center min-h-[88px] hover:border-amber transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber ${
          isReturned ? 'opacity-85' : ''
        }`}
      >
        <div className="w-20 h-20 rounded-sm overflow-hidden bg-surface-container-low shrink-0">
          <ResilientImage
            src={item.imageUrl}
            alt={item.imageAlt || item.title}
            fallbackIcon={item.fallbackIcon}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-gutter-xs">
            <StatusBadge status={item.status} compact />
            <span className="font-label text-[13px] leading-[18px] font-semibold text-outline tabular-nums shrink-0">
              {item.dateLabel}
            </span>
          </div>
          <h2 className="font-title text-[17px] leading-6 font-semibold tracking-[-0.1px] text-on-surface truncate mt-1">
            {item.title}
          </h2>
          <p className="font-body text-[15px] leading-[23px] text-on-surface-variant truncate">
            {item.shortLocation}
          </p>
        </div>
      </button>
    );
  }

  if (variant === 'mobile-featured') {
    return (
      <button
        type="button"
        onClick={() => onSelect(item.id)}
        className={`w-full text-left bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden shadow-sm flex flex-col hover:border-amber transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber ${
          isReturned ? 'opacity-85' : ''
        }`}
      >
        <div className="relative aspect-[16/10] w-full bg-surface-container-low overflow-hidden">
          <ResilientImage
            src={item.imageUrl}
            alt={item.imageAlt || item.title}
            fallbackIcon={item.fallbackIcon}
            className="w-full h-full object-cover"
          />
          <StatusBadge
            status={item.status}
            className="absolute top-gutter-sm left-gutter-sm"
          />
        </div>
        <div className="p-gutter-md flex flex-col gap-gutter-xs w-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-[17px] leading-6 font-semibold tracking-[-0.1px] text-on-surface">
              {item.title}
            </h2>
            <span className="font-label text-[13px] leading-[18px] font-semibold text-outline tabular-nums shrink-0">
              {item.dateLabel}
            </span>
          </div>
          <p className="font-body text-[15px] leading-[23px] text-on-surface-variant">
            {item.shortLocation} · {item.shortDescription}
          </p>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className={`cursor-target card-reveal group text-left flex flex-col h-full bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber ${
        isReturned ? 'opacity-85' : ''
      }`}
    >
      <div className="relative aspect-[4/3] w-full bg-surface-container-low overflow-hidden">
        <ResilientImage
          src={item.imageUrl}
          alt={item.imageAlt || item.title}
          fallbackIcon={item.fallbackIcon}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200 ease-out"
        />
        <StatusBadge
          status={item.status}
          className="absolute top-gutter-sm left-gutter-sm"
        />
      </div>
      <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 w-full">
        <header className="flex items-start justify-between gap-gutter-sm w-full">
          <h3 className="font-title text-[17px] leading-6 font-semibold tracking-[-0.1px] text-on-surface">
            {item.title}
          </h3>
          <span className="font-label text-[13px] leading-[18px] font-semibold text-outline tabular-nums shrink-0">
            {item.dateLabel}
          </span>
        </header>
        <p className="font-body text-[15px] leading-[23px] text-on-surface-variant text-balance">
          {item.shortDescription}
        </p>
        <footer className="mt-auto pt-gutter-sm border-t border-outline-variant flex items-center justify-between text-on-surface-variant w-full">
          <span className="inline-flex items-center gap-1 min-w-0">
            <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
              location_on
            </span>
            <span className="font-label text-[13px] leading-[18px] font-semibold truncate">
              {item.shortLocation}
            </span>
          </span>
          <span
            className={`font-label text-[13px] leading-[18px] font-semibold shrink-0 ${
              isReturned ? 'text-outline' : 'text-primary'
            }`}
          >
            {isReturned ? 'Returned' : 'View details →'}
          </span>
        </footer>
      </div>
    </button>
  );
}
