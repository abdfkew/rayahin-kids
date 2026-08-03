import { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WorkCard, WorkCardItem, AccentColor } from './WorkCard';

export interface ShelfTheme {
  /** Tailwind text color class for the title */
  title: string;
  /** Emoji + label */
  label: string;
}

interface ContentShelfProps {
  theme: ShelfTheme;
  works: WorkCardItem[];
  isFavorite: (name: string, link: string) => boolean;
  onToggleFavorite: (work: WorkCardItem) => void;
  onTrack: (work: WorkCardItem, overrideLink?: string) => void;
  accent?: AccentColor;
  /** Unique key used to remember the horizontal scroll position of this shelf */
  storageKey?: string;
}

/**
 * Streaming-platform style shelf: two parallel rows that scroll horizontally
 * together using native CSS scroll-snap (no physics / drag library).
 * On desktop, floating nav buttons appear conditionally based on scroll position.
 */
export const ContentShelf = ({
  theme,
  works,
  isFavorite,
  onToggleFavorite,
  onTrack,
  accent = 'orange',
  storageKey,
}: ContentShelfProps) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollStart, setCanScrollStart] = useState(false);
  const [canScrollEnd, setCanScrollEnd] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    // RTL: scrollLeft is <= 0. Use absolute value for comparisons.
    const scrolled = Math.abs(el.scrollLeft);
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollStart(scrolled > 4); // moved from start = can go back
    setCanScrollEnd(scrolled < maxScroll - 4); // still more content to reveal
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      ro.disconnect();
    };
  }, [updateScrollState, works.length]);

  // Remember / restore this shelf's horizontal position across navigation
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !storageKey) return;
    const key = `shelf:${storageKey}`;
    const saved = Number(sessionStorage.getItem(key) ?? '0');
    if (saved) el.scrollLeft = saved;

    let ticking = false;
    const save = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        sessionStorage.setItem(key, String(el.scrollLeft));
        ticking = false;
      });
    };
    el.addEventListener('scroll', save, { passive: true });
    return () => {
      el.removeEventListener('scroll', save);
      sessionStorage.setItem(key, String(el.scrollLeft));
    };
  }, [storageKey, works.length]);


  const scrollByPage = (direction: 'next' | 'prev') => {
    const el = scrollerRef.current;
    if (!el) return;
    // Scroll by ~80% of visible width for a comfortable page step
    const delta = el.clientWidth * 0.8;
    // In RTL layouts, positive delta moves toward the visual start.
    // scrollBy respects direction, so we invert based on the writing mode.
    const isRTL = getComputedStyle(el).direction === 'rtl';
    const sign = direction === 'next' ? -1 : 1; // "next" = reveal more on the left in RTL
    el.scrollBy({ left: (isRTL ? sign : -sign) * delta, behavior: 'smooth' });
  };

  if (works.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className={`text-lg md:text-xl font-bold ${theme.title}`}>
          {theme.label}
        </h2>
        <span className="text-xs text-gray-500">{works.length} عمل</span>
      </div>

      <div className="relative group">
        <div
          ref={scrollerRef}
          className="grid grid-rows-2 grid-flow-col auto-cols-[78vw] sm:auto-cols-[55vw] md:auto-cols-[320px] gap-3 overflow-x-auto snap-x scroll-smooth scrollbar-hide pb-2"
          style={{
            scrollPaddingInlineStart: '0.5rem',
            scrollPaddingInlineEnd: '0.5rem',
          }}
        >
          {works.map((work, i) => (
            <WorkCard
              key={`${work.name}-${i}`}
              work={work}
              accent={accent}
              isFavorite={isFavorite(work.name, work.link)}
              onToggleFavorite={() => onToggleFavorite(work)}
              onTrack={(override) => onTrack(work, override)}
            />
          ))}
        </div>

        {/* Floating nav buttons — desktop only. In RTL: "next" reveals content on the left. */}
        <button
          type="button"
          onClick={() => scrollByPage('next')}
          aria-label="عرض المزيد"
          className={`hidden md:flex absolute start-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-white/85 backdrop-blur-md border border-gray-200 shadow-lg text-gray-700 hover:bg-white hover:scale-105 transition-all ${
            canScrollEnd ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByPage('prev')}
          aria-label="الرجوع للبداية"
          className={`hidden md:flex absolute end-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-white/85 backdrop-blur-md border border-gray-200 shadow-lg text-gray-700 hover:bg-white hover:scale-105 transition-all ${
            canScrollStart ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
