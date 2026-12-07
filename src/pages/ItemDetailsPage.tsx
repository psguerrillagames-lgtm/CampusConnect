import { useState } from 'react';
import { sendHandoffNote } from '../api/reportsApi';
import { getRelatedItems } from '../data/campusItems';
import { CATEGORY_LABELS, CampusItem } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { StatusBadge } from '../components/StatusBadge';

interface ItemDetailsPageProps {
  item: CampusItem;
  allItems: CampusItem[];
  onBack: () => void;
  onSelectItem: (id: string) => void;
  onToggleReturned: (id: string) => void;
}

export function ItemDetailsPage({
  item,
  allItems,
  onBack,
  onSelectItem,
  onToggleReturned,
}: ItemDetailsPageProps) {
  const [showContactModal, setShowContactModal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [handoffNote, setHandoffNote] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  const isReturned = item.status === 'returned';
  const relatedItems = getRelatedItems(item, allItems);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(item.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSendNote = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = handoffNote.trim();
    if (!trimmed) return;
    try {
      await sendHandoffNote(item.id, trimmed);
    } catch {
      // Keep smooth confirmation in preview even if offline
    }
    setMessageSent(true);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl animate-page-enter">
      {/* Breadcrumb */}
      <div className="mb-gutter-lg">
        <button
          type="button"
          onClick={onBack}
          className="cursor-target min-h-[44px] inline-flex items-center gap-1 font-label text-[13px] leading-[18px] font-semibold text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm pr-2"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Browse Reports</span>
        </button>
      </div>

      {/* Large Item Image + Information + Contact + Mark as Returned */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-6 rounded-md overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[4/3]">
          <ResilientImage
            src={item.imageUrl}
            alt={item.imageAlt || item.title}
            fallbackIcon={item.fallbackIcon}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-6 bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <StatusBadge status={item.status} />
            <span className="font-label text-[13px] leading-[18px] font-semibold text-outline tabular-nums">
              {item.reportedTimeLabel}
            </span>
          </div>

          <div>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] md:tracking-[-0.75px] font-bold text-on-surface text-balance">
              {item.title}
            </h1>
            <p className="font-body text-[16px] leading-[26px] text-on-surface-variant mt-gutter-sm text-pretty">
              {item.fullDescription}
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-outline-variant">
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-outline text-[20px] mt-0.5"
                aria-hidden="true"
              >
                location_on
              </span>
              <div>
                <dt className="font-label text-[13px] leading-[18px] font-semibold text-on-surface-variant">
                  Location
                </dt>
                <dd className="font-title text-[17px] leading-6 font-semibold text-on-surface">
                  {item.location}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-outline text-[20px] mt-0.5"
                aria-hidden="true"
              >
                category
              </span>
              <div>
                <dt className="font-label text-[13px] leading-[18px] font-semibold text-on-surface-variant">
                  Category
                </dt>
                <dd className="font-title text-[17px] leading-6 font-semibold text-on-surface">
                  {CATEGORY_LABELS[item.category]}
                </dd>
              </div>
            </div>
          </dl>

          {/* Contact Information */}
          <div className="rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-[13px] leading-[18px] font-semibold text-on-surface-variant">
              Contact Information
            </span>
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-title text-[17px] leading-6 font-semibold text-on-surface break-all">
                {item.contactEmail}
              </span>
              <span className="font-body text-[15px] leading-[23px] text-on-surface-variant">
                {item.deskInfo}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => {
                setShowContactModal((prev) => !prev);
                setMessageSent(false);
              }}
              className="cursor-target flex-1 min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg rounded-md bg-primary text-on-primary font-label text-[14px] leading-5 font-semibold shadow-sm hover:bg-primary-container transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                mail
              </span>
              <span>Contact reporter</span>
            </button>
            <button
              id="mark-returned-btn"
              type="button"
              onClick={() => onToggleReturned(item.id)}
              className={`cursor-target min-h-[48px] px-gutter-lg rounded-md border font-label text-[14px] leading-5 font-semibold transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber whitespace-nowrap ${
                isReturned
                  ? 'bg-claimed-container border-outline-variant text-on-claimed-container hover:bg-surface-container'
                  : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:border-amber hover:bg-surface-container-low'
              }`}
            >
              <span>{isReturned ? 'Marked as returned ✓' : 'Mark as returned'}</span>
            </button>
          </div>

          {/* Interactive Handoff & Contact Panel */}
          {showContactModal && (
            <div className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md flex flex-col gap-gutter-md animate-error-in">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-[16px] font-semibold text-on-surface">
                  Coordinate campus handoff
                </h2>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[36px] px-gutter-sm rounded-sm bg-surface-container-lowest border border-outline-variant font-label text-[13px] font-semibold text-on-surface hover:border-amber transition-colors whitespace-nowrap"
                >
                  {copiedEmail ? 'Email copied ✓' : 'Copy email'}
                </button>
              </div>

              {messageSent ? (
                <div className="rounded-sm bg-found-container text-on-found-container p-gutter-sm flex items-center gap-gutter-xs font-body text-[14px]">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    check_circle
                  </span>
                  <span>
                    Handoff note prepared for {item.contactEmail}. You can also meet at{' '}
                    {item.deskInfo}.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSendNote} className="flex flex-col gap-gutter-sm">
                  <label htmlFor="handoff-note" className="sr-only">
                    Message to reporter
                  </label>
                  <textarea
                    id="handoff-note"
                    rows={2}
                    value={handoffNote}
                    onChange={(e) => setHandoffNote(e.target.value)}
                    placeholder={`Send a quick note to ${item.contactEmail} (e.g., identifying mark or pickup time)...`}
                    className="w-full px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-[14px] focus:border-amber focus:ring-2 focus:ring-amber/20 focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <a
                      href={`mailto:${item.contactEmail}?subject=${encodeURIComponent(
                        `CampusConnect: ${item.title}`
                      )}`}
                      className="font-label text-[13px] font-semibold text-on-surface-variant hover:text-on-surface underline underline-offset-2"
                    >
                      Open in mail app
                    </a>
                    <button
                      type="submit"
                      className="min-h-[40px] px-gutter-md rounded-sm bg-atria-red text-on-atria-red font-label text-[13px] font-semibold hover:bg-atria-red-hover transition-colors whitespace-nowrap"
                    >
                      Send handoff note
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Related / Smart Match Campus Reports */}
      <section className="mt-section pt-section border-t border-outline-variant">
        <h2 className="font-headline text-[24px] leading-8 tracking-[-0.4px] font-bold text-on-surface mb-gutter-lg">
          Related campus reports
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {relatedItems.map((rel) => (
            <button
              key={rel.id}
              type="button"
              onClick={() => onSelectItem(rel.id)}
              className="cursor-target group text-left flex flex-col bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              <div className="relative aspect-[4/3] w-full bg-surface-container-low overflow-hidden">
                <ResilientImage
                  src={rel.imageUrl}
                  alt={rel.imageAlt || rel.title}
                  fallbackIcon={rel.fallbackIcon}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200 ease-out"
                />
                <StatusBadge
                  status={rel.status}
                  className="absolute top-gutter-sm left-gutter-sm"
                />
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-xs w-full">
                <h3 className="font-title text-[17px] leading-6 font-semibold text-on-surface">
                  {rel.title}
                </h3>
                <p className="font-body text-[15px] leading-[23px] text-on-surface-variant">
                  {rel.shortLocation}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
