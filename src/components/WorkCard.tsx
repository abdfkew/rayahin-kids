import { Check, ExternalLink, Heart, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getMemorizedSurahs, setSurahMemorized } from '@/lib/quranProgress';
import { buildWatchUrl, getSafeExternalUrl, parseYouTubeLink } from '@/lib/youtube';
import { buildViewUrl, isEmbeddableSite } from '@/lib/inSiteView';
import type { FavoriteWork } from '@/lib/favorites';

export type WorkCardItem = FavoriteWork;

export type AccentColor = 'orange' | 'green' | 'blue';

interface WorkCardProps {
  work: WorkCardItem;
  isFavorite: boolean;
  visited: boolean;
  onToggleFavorite: () => void;
  onTrack: (overrideLink?: string) => void;
  accent?: AccentColor;
}

const ACCENT = {
  orange: {
    badge: 'bg-rayahen-light-orange text-orange-900',
    favFill: 'fill-rayahen-orange text-rayahen-orange',
    btn: 'text-orange-800 border-rayahen-orange/40 hover:bg-rayahen-light-orange',
  },
  green: {
    badge: 'bg-rayahen-light-green text-emerald-900',
    favFill: 'fill-rayahen-green text-rayahen-green',
    btn: 'text-emerald-800 border-rayahen-green/40 hover:bg-rayahen-light-green',
  },
  blue: {
    badge: 'bg-rayahen-light-blue text-blue-900',
    favFill: 'fill-rayahen-blue text-rayahen-blue',
    btn: 'text-blue-800 border-rayahen-blue/40 hover:bg-rayahen-light-blue',
  },
} as const;

export const WorkCard = ({
  work,
  isFavorite,
  visited: _visited,
  onToggleFavorite,
  onTrack,
  accent = 'orange',
}: WorkCardProps) => {
  const a = ACCENT[accent];
  const isSurah = work.type === 'القرآن الكريم';
  const [memorized, setMemorized] = useState(() => isSurah && getMemorizedSurahs().has(work.link));
  const location = useLocation();
  const target = parseYouTubeLink(work.link);
  const appLinks = work.type === 'تطبيقات' ? [
    { label: 'آندرويد', href: getSafeExternalUrl(work.androidLink ?? '') },
    { label: 'أيفون', href: getSafeExternalUrl(work.iosLink ?? '') },
  ].filter((link): link is { label: string; href: string } => link.href !== null) : [];

  return (
    <article className="snap-start bg-white border border-gray-200 rounded-2xl p-4 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-1.5 -mt-2 mb-1">
        <button
          type="button"
          onClick={onToggleFavorite}
          className="me-auto -ms-2 size-11 shrink-0 flex items-center justify-center rounded-full hover:bg-gray-50 transition-colors"
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
        >
          <Heart className={`size-5 ${isFavorite ? a.favFill : 'text-gray-500'}`} aria-hidden="true" />
        </button>
        {isSurah && (
          <button
            type="button"
            onClick={() => setMemorized(setSurahMemorized(work.link, !memorized).has(work.link))}
            aria-pressed={memorized}
            className={`min-h-9 inline-flex items-center gap-1 px-2.5 rounded-full text-xs font-bold border transition-colors ${
              memorized
                ? 'bg-emerald-700 border-emerald-700 text-white'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-emerald-50'
            }`}
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {memorized ? 'تم الحفظ' : 'حفظتها؟'}
          </button>
        )}
        <span
          className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${a.badge}`}
        >
          {work.type}
        </span>
      </div>

      <h3 className="text-sm font-bold text-gray-900 line-clamp-2 text-right mb-1">
        {work.name}
      </h3>
      <p className="text-sm text-gray-700 text-right flex-1 leading-relaxed whitespace-normal break-words">
        {work.description}
      </p>

      <div className="mt-3">
        {work.type === 'تطبيقات' ? (
          appLinks.length > 0 ? (
            <div className="flex gap-2">
              {appLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onTrack(href)}
                  className={`flex-1 min-h-11 inline-flex items-center justify-center gap-1.5 text-sm font-medium border rounded-lg py-2 transition-colors ${a.btn}`}
                >
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          ) : <p className="text-sm text-gray-700">روابط التحميل غير متاحة</p>
        ) : isEmbeddableSite(work.link) ? (
          <Link
            to={buildViewUrl({
              link: work.link,
              title: work.name,
              accent,
              back: `${location.pathname}${location.search}`,
            })}
            onClick={() => onTrack()}
            className={`w-full min-h-11 inline-flex items-center justify-center gap-1.5 text-sm font-medium border rounded-lg py-2 transition-colors ${a.btn}`}
          >
            <PlayCircle className="w-3 h-3" />
            مشاهدة العمل
          </Link>
        ) : target.kind !== 'external' ? (
          <Link
            to={buildWatchUrl({
              link: work.link,
              title: work.name,
              accent,
              back: `${location.pathname}${location.search}`,
            })}
            onClick={() => onTrack()}
            className={`w-full min-h-11 inline-flex items-center justify-center gap-1.5 text-sm font-medium border rounded-lg py-2 transition-colors ${a.btn}`}
          >
            <PlayCircle className="w-3 h-3" />
            مشاهدة العمل
          </Link>
        ) : (
          <a
            href={target.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onTrack()}
            className={`w-full min-h-11 inline-flex items-center justify-center gap-1.5 text-sm font-medium border rounded-lg py-2 transition-colors ${a.btn}`}
          >
            <ExternalLink className="w-3 h-3" />
            مشاهدة العمل
          </a>
        )}

      </div>
    </article>
  );
};
