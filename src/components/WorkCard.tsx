import { Check, ExternalLink, Heart, PlayCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { buildWatchUrl, parseYouTubeLink } from '@/lib/youtube';
import { buildViewUrl, isEmbeddableSite } from '@/lib/inSiteView';
import { getVisitedSurahs } from '@/lib/quranProgress';

export interface WorkCardItem {
  name: string;
  description: string;
  link: string;
  androidLink?: string;
  iosLink?: string;
  type: string;
}

export type AccentColor = 'orange' | 'green' | 'blue';

interface WorkCardProps {
  work: WorkCardItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onTrack: (overrideLink?: string) => void;
  accent?: AccentColor;
}

const ACCENT = {
  orange: {
    badge: 'bg-rayahen-orange text-white',
    favFill: 'fill-rayahen-orange text-rayahen-orange',
    btn: 'text-rayahen-orange border-rayahen-orange/40 hover:bg-rayahen-light-orange',
  },
  green: {
    badge: 'bg-rayahen-green text-white',
    favFill: 'fill-rayahen-green text-rayahen-green',
    btn: 'text-rayahen-green border-rayahen-green/40 hover:bg-rayahen-light-green',
  },
  blue: {
    badge: 'bg-rayahen-blue text-white',
    favFill: 'fill-rayahen-blue text-rayahen-blue',
    btn: 'text-rayahen-blue border-rayahen-blue/40 hover:bg-rayahen-light-blue',
  },
} as const;

export const WorkCard = ({
  work,
  isFavorite,
  onToggleFavorite,
  onTrack,
  accent = 'orange',
}: WorkCardProps) => {
  const a = ACCENT[accent];
  const location = useLocation();
  // Any YouTube link (video, playlist, or channel) is handled by the in-site
  // player — channels get a clear Arabic notice there instead of a raw dump.
  const openInSite = parseYouTubeLink(work.link).kind !== 'external';

  return (
    <article className="snap-start bg-white border border-gray-200 rounded-2xl p-4 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow relative">
      <button
        onClick={onToggleFavorite}
        className="absolute top-2 start-2 z-10 p-1.5 rounded-full hover:bg-gray-50 transition-colors"
        aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            isFavorite ? a.favFill : 'text-gray-300 hover:text-gray-400'
          }`}
        />
      </button>

      <div className="flex justify-end items-center gap-1.5 mb-2">
        {work.type === 'القرآن الكريم' && getVisitedSurahs().has(work.link) && (
          <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-emerald-700" aria-label="تمت زيارتها">
            <Check className="w-3 h-3" />
            شوهدت
          </span>
        )}
        <span
          className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${a.badge}`}
        >
          {work.type}
        </span>
      </div>

      <h3 className="text-sm font-bold text-gray-800 line-clamp-2 text-right mb-1">
        {work.name}
      </h3>
      <p className="text-xs text-gray-500 text-right flex-1 leading-relaxed whitespace-normal break-words">
        {work.description}
      </p>

      <div className="mt-3">
        {work.type === 'تطبيقات' ? (
          <div className="flex gap-2">
            <a
              href={work.androidLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrack(work.androidLink)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium border rounded-lg py-2 transition-colors ${a.btn}`}
            >
              <ExternalLink className="w-3 h-3" />
              آندرويد
            </a>
            <a
              href={work.iosLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrack(work.iosLink)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium border rounded-lg py-2 transition-colors ${a.btn}`}
            >
              <ExternalLink className="w-3 h-3" />
              أيفون
            </a>
          </div>
        ) : isEmbeddableSite(work.link) ? (
          <Link
            to={buildViewUrl({
              link: work.link,
              title: work.name,
              accent,
              back: `${location.pathname}${location.search}`,
            })}
            onClick={() => onTrack()}
            className={`w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium border rounded-lg py-2 transition-colors ${a.btn}`}
          >
            <PlayCircle className="w-3 h-3" />
            مشاهدة العمل
          </Link>
        ) : openInSite ? (
          <Link
            to={buildWatchUrl({
              link: work.link,
              title: work.name,
              accent,
              back: `${location.pathname}${location.search}`,
            })}
            onClick={() => onTrack()}
            className={`w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium border rounded-lg py-2 transition-colors ${a.btn}`}
          >
            <PlayCircle className="w-3 h-3" />
            مشاهدة العمل
          </Link>
        ) : (
          <a
            href={work.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onTrack()}
            className={`w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium border rounded-lg py-2 transition-colors ${a.btn}`}
          >
            <ExternalLink className="w-3 h-3" />
            مشاهدة العمل
          </a>
        )}

      </div>
    </article>
  );
};
