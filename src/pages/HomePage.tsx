import { useEffect, useState } from 'react';
import { HERO_CAMPUS_IMAGE_URL } from '../data/campusItems';
import { AppView, CampusItem } from '../types';
import { ReportCard } from '../components/ReportCard';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  items: CampusItem[];
  onNavigate: (view: AppView) => void;
  onSelectItem: (id: string) => void;
}

export function HomePage({ items, onNavigate, onSelectItem }: HomePageProps) {
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onScroll = () => {
      setParallaxOffset(Math.min(24, window.scrollY * 0.06));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const recentItems = items.slice(0, 3);

  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pt-section pb-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div
              className="animate-stagger inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant"
              style={{ '--stagger': 0 } as React.CSSProperties}
            >
              <span className="material-symbols-outlined text-[15px] text-amber-hover" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-[13px] leading-[18px] font-semibold text-on-surface-variant">
                Atria Institute of Technology · Hebbal, Bengaluru
              </span>
            </div>

            <h1
              className="animate-stagger font-display text-[32px] leading-[38px] tracking-[-0.75px] md:text-[56px] md:leading-[64px] md:tracking-[-1.5px] font-extrabold text-on-surface text-balance"
              style={{ '--stagger': 1 } as React.CSSProperties}
            >
              Lost something on campus? Let Atria help.
            </h1>

            <p
              className="animate-stagger font-body text-[16px] leading-[26px] text-on-surface-variant text-pretty max-w-prose"
              style={{ '--stagger': 2 } as React.CSSProperties}
            >
              Report misplaced laptops, student IDs, lab notebooks, or keys across Atria Institute of Technology and coordinate safe handoffs through campus desks.
            </p>

            <div
              className="animate-stagger flex flex-wrap items-center gap-gutter-md pt-gutter-xs"
              style={{ '--stagger': 3 } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={() => onNavigate('report')}
                className="cursor-target inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg rounded-md bg-atria-red text-on-atria-red shadow-md hover:bg-atria-red-hover hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  edit_document
                </span>
                <span className="font-label text-[14px] leading-5 font-semibold">
                  Report an item
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('browse')}
                className="cursor-target inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg rounded-md bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-amber hover:bg-surface-container-low hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <span className="font-label text-[14px] leading-5 font-semibold">
                  Browse reports
                </span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="cursor-target relative rounded-lg overflow-hidden border border-outline-variant shadow-md bg-surface-container-low aspect-[16/10]">
              <ResilientImage
                id="hero-parallax-img"
                src={HERO_CAMPUS_IMAGE_URL}
                alt="Atria Institute of Technology campus courtyard and academic building"
                fallbackIcon="school"
                className="w-full h-full object-cover will-change-transform transition-transform duration-200 ease-out"
                style={{
                  transform:
                    parallaxOffset > 0
                      ? `translateY(${parallaxOffset}px) scale(1.02)`
                      : undefined,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three How It Works Cards */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section border-t border-outline-variant">
        <div className="max-w-2xl mb-gutter-xl">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] md:tracking-[-0.75px] font-bold text-on-surface text-balance">
            How it works
          </h2>
          <p className="font-body text-[16px] leading-[26px] text-on-surface-variant mt-gutter-xs">
            A straightforward process built for Atria students and faculty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <article className="cursor-target bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 ease-out flex flex-col gap-gutter-md">
            <span className="w-11 h-11 rounded-md bg-surface-container-low text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                post_add
              </span>
            </span>
            <h3 className="font-headline text-[20px] leading-7 tracking-[-0.25px] font-semibold text-on-surface">
              1. Submit a report
            </h3>
            <p className="font-body text-[15px] leading-[23px] text-on-surface-variant">
              Share the item title, category, Atria building location, date, and your @atria.edu.in contact email.
            </p>
          </article>

          <article className="cursor-target bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 ease-out flex flex-col gap-gutter-md">
            <span className="w-11 h-11 rounded-md bg-amber-soft text-on-amber-soft flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                manage_search
              </span>
            </span>
            <h3 className="font-headline text-[20px] leading-7 tracking-[-0.25px] font-semibold text-on-surface">
              2. Search campus listings
            </h3>
            <p className="font-body text-[15px] leading-[23px] text-on-surface-variant">
              Filter active reports by Lost, Found, or Returned status and category across all campus blocks.
            </p>
          </article>

          <article className="cursor-target bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 ease-out flex flex-col gap-gutter-md">
            <span className="w-11 h-11 rounded-md bg-found-container text-on-found-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                handshake
              </span>
            </span>
            <h3 className="font-headline text-[20px] leading-7 tracking-[-0.25px] font-semibold text-on-surface">
              3. Verify and collect
            </h3>
            <p className="font-body text-[15px] leading-[23px] text-on-surface-variant">
              Contact the finder directly or collect verified belongings from the Student Welfare &amp; Security Desk.
            </p>
          </article>
        </div>
      </section>

      {/* Three Recent Report Cards */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pb-section-lg pt-gutter-lg">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] md:tracking-[-0.75px] font-bold text-on-surface">
              Recent campus reports
            </h2>
            <p className="font-body text-[15px] leading-[23px] text-on-surface-variant mt-gutter-xs">
              Latest items reported across Atria Institute of Technology.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('browse')}
            className="cursor-target min-h-[44px] inline-flex items-center gap-1 font-label text-[14px] leading-5 font-semibold text-primary hover:text-amber-hover transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm px-2 whitespace-nowrap"
          >
            <span>Browse all reports</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
          {recentItems.map((item) => (
            <ReportCard key={item.id} item={item} onSelect={onSelectItem} />
          ))}
        </div>
      </section>
    </div>
  );
}
