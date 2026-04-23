import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WorkCard, WorkCardItem } from './WorkCard';

export interface ShelfTheme {
  /** Tailwind background gradient classes for the shelf container */
  bg: string;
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
}

/**
 * A streaming-platform style shelf:
 * - Two parallel rows
 * - Horizontal swipe (RTL) — both rows move together
 * - Distributes items in column-major order so swiping reveals new pairs
 */
export const ContentShelf = ({
  theme,
  works,
  isFavorite,
  onToggleFavorite,
  onTrack,
}: ContentShelfProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: 'rtl',
    align: 'start',
    loop: false,
    dragFree: true,
    skipSnaps: true,
    duration: 22,
    watchDrag: true,
    containScroll: false,
  });

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  if (works.length === 0) return null;

  // Build columns of size 2 for the double-row layout
  const columns: WorkCardItem[][] = [];
  for (let i = 0; i < works.length; i += 2) {
    columns.push(works.slice(i, i + 2));
  }

  return (
    <section
      className={`rounded-3xl p-5 md:p-6 mb-8 shadow-lg backdrop-blur-sm border border-white/40 ${theme.bg}`}
    >
      <div className="flex items-center justify-between mb-4 gap-3">
        <h2 className={`text-xl md:text-2xl font-bold ${theme.title}`}>{theme.label}</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            {works.length} عمل
          </span>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full h-9 w-9 shrink-0"
            onClick={scrollPrev}
            disabled={!canPrev}
            aria-label="السابق"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full h-9 w-9 shrink-0"
            onClick={scrollNext}
            disabled={!canNext}
            aria-label="التالي"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="overflow-hidden -mx-1 select-none" ref={emblaRef} style={{ touchAction: 'pan-y' }}>
        <div className="flex gap-4 px-1 cursor-grab active:cursor-grabbing">
          {columns.map((col, idx) => (
            <div
              key={idx}
              className="shrink-0 grow-0 flex flex-col gap-4 basis-[85%] sm:basis-[55%] md:basis-[40%] lg:basis-[30%] xl:basis-[24%]"
            >
              {col.map((work, i) => (
                <WorkCard
                  key={`${work.name}-${i}`}
                  work={work}
                  isFavorite={isFavorite(work.name, work.link)}
                  onToggleFavorite={() => onToggleFavorite(work)}
                  onTrack={(override) => onTrack(work, override)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
