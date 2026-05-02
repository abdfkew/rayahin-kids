import { ExternalLink, Heart, Tv, Music, BookOpen, Smartphone, Star, Share2 } from 'lucide-react';
import { useState } from 'react';
import { ShareButtons } from './ShareButtons';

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

const TYPE_ICON: Record<string, typeof Tv> = {
  'كرتون': Tv,
  'برنامج': Star,
  'فاصل': BookOpen,
  'أناشيد': Music,
  'تطبيقات': Smartphone,
  'القرآن الكريم': BookOpen,
};

const TYPE_ICON_COLOR: Record<string, string> = {
  'كرتون': 'text-orange-400',
  'برنامج': 'text-green-400',
  'فاصل': 'text-blue-400',
  'أناشيد': 'text-purple-400',
  'تطبيقات': 'text-indigo-400',
  'القرآن الكريم': 'text-emerald-500',
};

export const WorkCard = ({
  work,
  isFavorite,
  onToggleFavorite,
  onTrack,
  accent = 'orange',
}: WorkCardProps) => {
  const a = ACCENT[accent];
  const [showShare, setShowShare] = useState(false);
  const [animateFav, setAnimateFav] = useState(false);
  const Icon = TYPE_ICON[work.type] || Star;
  const iconColor = TYPE_ICON_COLOR[work.type] || 'text-gray-400';

  const handleFav = () => {
    setAnimateFav(true);
    onToggleFavorite();
    setTimeout(() => setAnimateFav(false), 400);
  };

  return (
    <article className="snap-start bg-white border border-gray-100 rounded-2xl p-4 flex flex-col h-full shadow-sm hover:shadow-lg transition-all duration-300 relative group"
      style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}
    >
      {/* Favorite button */}
      <button
        onClick={handleFav}
        className="absolute top-2 start-2 z-10 p-2 rounded-full hover:bg-gray-50 transition-all"
        aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
      >
        <Heart
          className={`w-5 h-5 transition-all ${
            isFavorite ? a.favFill : 'text-gray-300 hover:text-gray-400'
          } ${animateFav ? 'scale-125' : 'scale-100'}`}
          style={{ transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.2s, fill 0.2s' }}
        />
      </button>

      {/* Share button */}
      <button
        onClick={() => setShowShare(!showShare)}
        className="absolute top-2 end-12 z-10 p-2 rounded-full hover:bg-gray-50 transition-colors opacity-0 group-hover:opacity-100"
        aria-label="مشاركة"
      >
        <Share2 className="w-4 h-4 text-gray-400" />
      </button>

      {/* Share popup */}
      {showShare && (
        <div className="absolute top-12 start-2 z-20 bg-white rounded-xl shadow-lg border p-3 animate-scale-in">
          <ShareButtons
            compact
            url={work.link || undefined}
            title={work.name}
            text={`🍃 ${work.name} — من مبادرة رياحين`}
          />
        </div>
      )}

      {/* Type badge + icon */}
      <div className="flex items-center justify-between mb-2">
        <Icon className={`w-6 h-6 ${iconColor}`} />
        <span
          className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium ${a.badge}`}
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
              className={`flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium border rounded-xl py-2.5 transition-all hover:scale-[1.02] ${a.btn}`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              آندرويد
            </a>
            <a
              href={work.iosLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrack(work.iosLink)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium border rounded-xl py-2.5 transition-all hover:scale-[1.02] ${a.btn}`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              أيفون
            </a>
          </div>
        ) : (
          <a
            href={work.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onTrack()}
            className={`w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium border rounded-xl py-2.5 transition-all hover:scale-[1.02] ${a.btn}`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            مشاهدة العمل
          </a>
        )}
      </div>
    </article>
  );
};
