import { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WorkCard, WorkCardItem, AccentColor } from './WorkCard';
import { readScrollPosition, writeScrollPosition } from '@/lib/scrollPosition';
import { workKey } from '@/lib/favorites';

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
  visitedSurahs: ReadonlySet<string>;
  onToggleFavorite: (work: WorkCardItem) => void;
  onTrack: (work: WorkCardItem, overrideLink?: string) => void;
  accent?: AccentColor;
  /** Unique key used to remember the horizontal scroll position of this shelf */
  storageKey?: string;
  searchQuery: string;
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
  visitedSurahs,
  onToggleFavorite,
  onTrack,
  accent = 'orange',
  storageKey,
  searchQuery,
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

  // Remember / restore this shelf's horizontal position before the first paint so cards never jump.
  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (!storageKey || searchQuery) {
      el.scrollTo({ left: 0, behavior: 'instant' });
      return;
    }
    const key = `shelf:${storageKey}`;
    let position = readScrollPosition(key);
    el.scrollTo({ left: position, behavior: 'instant' });

    let frame = 0;
    const save = () => {
      position = el.scrollLeft;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        writeScrollPosition(key, position);
        frame = 0;
      });
    };
    el.addEventListener('scroll', save, { passive: true });
    return () => {
      el.removeEventListener('scroll', save);
      cancelAnimationFrame(frame);
      writeScrollPosition(key, position);
    };
  }, [storageKey, searchQuery, works.length]);


  const scrollByPage = (direction: 'next' | 'prev') => {
    const el = scrollerRef.current;
    if (!el) return;
    // Scroll by ~80% of visible width for a comfortable page step
    const delta = el.clientWidth * 0.8;
    // In RTL layouts, positive delta moves toward the visual start.
    // scrollBy respects direction, so we invert based on the writing mode.
    const isRTL = getComputedStyle(el).direction === 'rtl';
    const sign = direction === 'next' ? -1 : 1; // "next" = reveal more on the left in RTL
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: (isRTL ? sign : -sign) * delta, behavior: reducedMotion ? 'instant' : 'smooth' });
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
          className={`grid grid-flow-col gap-3 overflow-x-auto snap-x scroll-smooth scrollbar-hide pb-2 md:auto-cols-[320px] ${
            works.length === 1 ? 'grid-rows-1 auto-cols-fr' : 'grid-rows-2 auto-cols-[78vw] sm:auto-cols-[55vw]'
          }`}
          style={{
            scrollPaddingInlineStart: '0.5rem',
            scrollPaddingInlineEnd: '0.5rem',
          }}
        >
          {works.map((work) => (
            <WorkCard
              key={workKey(work)}
              work={work}
              accent={accent}
              isFavorite={isFavorite(work.name, work.link)}
              visited={visitedSurahs.has(work.link)}
              onToggleFavorite={() => onToggleFavorite(work)}
              onTrack={(override) => onTrack(work, override)}
            />
          ))}
        </div>

        {/* Floating nav buttons — desktop only. In RTL: "next" reveals content on the left. */}
        <button
          type="button"
          onClick={() => canScrollEnd && scrollByPage('next')}
          aria-label="عرض المزيد"
          aria-disabled={!canScrollEnd}
          tabIndex={canScrollEnd ? 0 : -1}
          className={`hidden md:flex absolute end-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-white/85 backdrop-blur-md border border-gray-200 shadow-lg text-gray-700 hover:bg-white hover:scale-105 transition-all focus-visible:opacity-100 ${
            canScrollEnd ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => canScrollStart && scrollByPage('prev')}
          aria-label="الرجوع للبداية"
          aria-disabled={!canScrollStart}
          tabIndex={canScrollStart ? 0 : -1}
          className={`hidden md:flex absolute start-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-white/85 backdrop-blur-md border border-gray-200 shadow-lg text-gray-700 hover:bg-white hover:scale-105 transition-all focus-visible:opacity-100 ${
            canScrollStart ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
