import { memo } from 'react';
import { PlayCircle } from 'lucide-react';
import type { PlaylistItem } from '@/lib/playlist';

interface PlaylistGridProps {
  items: readonly PlaylistItem[];
  currentId: string | null;
  colors: { ring: string; border: string; solid: string };
  onSelect: (videoId: string) => void;
}

const formatDuration = (seconds: number | null) => {
  if (!seconds || seconds <= 0) return null;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
};

interface PlaylistCardProps {
  item: PlaylistItem;
  active: boolean;
  colors: PlaylistGridProps['colors'];
  onSelect: PlaylistGridProps['onSelect'];
}

const PlaylistCard = memo(function PlaylistCard({ item, active, colors, onSelect }: PlaylistCardProps) {
  const duration = formatDuration(item.durationSeconds);
  return (
    <button
      type="button"
      onClick={() => onSelect(item.videoId)}
      aria-pressed={active}
      className={`group text-right rounded-2xl overflow-hidden border hover:shadow-md motion-safe:transition-shadow ${
        active
          ? `ring-2 ${colors.ring} ${colors.border} bg-white/85 shadow-lg`
          : 'border-white/60 bg-white/65 shadow-sm'
      }`}
    >
      <div className="relative aspect-video bg-gray-100 overflow-hidden [content-visibility:auto]">
        <img
          src={item.thumbnailUrl}
          alt=""
          loading="lazy"
          decoding="async"
          onError={(event) => { event.currentTarget.hidden = true; }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 flex items-center justify-center">
          <PlayCircle
            className="w-11 h-11 text-white drop-shadow-lg opacity-0 group-hover:opacity-100"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </div>
        {duration && (
          <span className="absolute bottom-1.5 end-1.5 bg-black/75 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-md">
            {duration}
          </span>
        )}
        <span className={`absolute top-1.5 start-1.5 text-[10px] font-bold text-white px-2 py-0.5 rounded-lg shadow-sm ${colors.solid}`}>
          {item.position}
        </span>
        {active && (
          <span className="absolute top-1.5 end-1.5 text-[10px] font-bold text-gray-800 bg-white/90 px-2 py-0.5 rounded-lg shadow-sm">
            يُعرض الآن
          </span>
        )}
      </div>
      <p className="p-2.5 text-xs font-semibold text-gray-800 line-clamp-2 leading-relaxed min-h-[3.25rem]">
        {item.title}
      </p>
    </button>
  );
});

export const PlaylistGrid = memo(function PlaylistGrid({ items, currentId, colors, onSelect }: PlaylistGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
      {items.map((item) => (
        <PlaylistCard
          key={item.videoId}
          item={item}
          active={item.videoId === currentId}
          colors={colors}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
});
