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
}

/**
 * Streaming-platform style shelf: two parallel rows that scroll horizontally
 * together using native CSS scroll-snap (no physics / drag library).
 */
export const ContentShelf = ({
  theme,
  works,
  isFavorite,
  onToggleFavorite,
  onTrack,
  accent = 'orange',
}: ContentShelfProps) => {
  if (works.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className={`text-lg md:text-xl font-bold ${theme.title}`}>
          {theme.label}
        </h2>
        <span className="text-xs text-gray-500">{works.length} عمل</span>
      </div>

      <div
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
    </section>
  );
};
