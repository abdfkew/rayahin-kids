import { useMemo } from 'react';
import { Heart, ArrowLeft } from 'lucide-react';
import { ContentShelf, ShelfTheme } from './ContentShelf';
import { WorkCardItem, WorkCard, AccentColor } from './WorkCard';
import { useClassifications, Classification } from '@/hooks/useClassifications';
import { useRotationTick } from '@/hooks/useRotationTick';
import { rotateList } from '@/hooks/useScrollRestore';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { getLastSurah } from '@/lib/quranProgress';
import { buildViewUrl, isEmbeddableSite } from '@/lib/inSiteView';

const ContinueSurah = ({ accent }: { accent: AccentColor }) => {
  const location = useLocation();
  const last = getLastSurah();
  if (!last || !isEmbeddableSite(last.link)) return null;
  return (
    <Link
      to={buildViewUrl({ link: last.link, title: last.name, accent, back: `${location.pathname}${location.search}` })}
      className="mb-3 flex items-center gap-3 px-4 py-3 rounded-[20px_8px_20px_8px] bg-card/70 backdrop-blur-md border border-border shadow-sm hover:bg-card transition-colors"
    >
      <BookOpen className="w-5 h-5 text-emerald-700 shrink-0 pointer-events-none" />
      <span className="flex-1 text-sm text-foreground">
        أكمل من حيث توقفت: <strong className="text-emerald-700">{last.name}</strong>
      </span>
      <ArrowLeft className="w-4 h-4 text-emerald-700 shrink-0 pointer-events-none" />
    </Link>
  );
};


const SHELVES: Array<{ key: Classification; theme: ShelfTheme }> = [
  {
    key: 'ترفيهي',
    theme: { label: '🎈 واحة المرح والسرور', title: 'text-rayahen-orange' },
  },
  {
    key: 'تربوي',
    theme: { label: '🌱 بستان القيم والأخلاق', title: 'text-rayahen-green' },
  },
  {
    key: 'تعليمي',
    theme: { label: '🧠 منارة العلم والاكتشاف', title: 'text-rayahen-blue' },
  },
  {
    key: 'ديني',
    theme: { label: '🕌 رياض الإيمان والقرآن', title: 'text-emerald-700' },
  },
];

const NASHEED_THEME: ShelfTheme = {
  label: '🎵 الأناشيد',
  title: 'text-rayahen-purple',
};

const QURAN_THEME: ShelfTheme = {
  label: '📖 القرآن الكريم',
  title: 'text-emerald-700',
};

const APPS_THEME: ShelfTheme = {
  label: '📱 التطبيقات',
  title: 'text-rayahen-blue',
};

interface StreamingWorksLayoutProps {
  works: WorkCardItem[];
  selectedFilter: string;
  searchQuery: string;
  isFavorite: (name: string, link: string) => boolean;
  toggleFavorite: (work: WorkCardItem) => void;
  trackClick: (work: WorkCardItem, overrideLink?: string) => void;
  favoriteWorks?: WorkCardItem[];
  /** Accent color used by all child cards (matches the page's age-group color) */
  accent?: AccentColor;
  /** Called when the user clicks the "browse all" CTA on the empty favorites state */
  onBrowseAll?: () => void;
}

const matchesSearch = (work: WorkCardItem, q: string) => {
  if (!q) return true;
  const s = q.toLowerCase();
  return (
    work.name.toLowerCase().includes(s) ||
    work.description.toLowerCase().includes(s)
  );
};

export const StreamingWorksLayout = ({
  works,
  selectedFilter,
  searchQuery,
  isFavorite,
  toggleFavorite,
  trackClick,
  favoriteWorks,
  accent = 'orange',
  onBrowseAll,
}: StreamingWorksLayoutProps) => {
  const { map: classMap, loading: classLoading } = useClassifications();
  const tick = useRotationTick();


  const filteredForShelves = useMemo(() => {
    return works.filter((w) => {
      if (w.type === 'القرآن الكريم' || w.type === 'تطبيقات') return false;
      if (selectedFilter === 'كرتون' && w.type !== 'كرتون') return false;
      if (selectedFilter === 'فاصل' && w.type !== 'فاصل') return false;
      if (selectedFilter === 'برنامج' && w.type !== 'برنامج') return false;
      if (selectedFilter === 'أناشيد' && w.type !== 'أناشيد') return false;
      if (w.type === 'أناشيد') return false;
      return matchesSearch(w, searchQuery);
    });
  }, [works, selectedFilter, searchQuery]);

  const anasheed = useMemo(
    () =>
      works.filter(
        (w) =>
          w.type === 'أناشيد' &&
          (selectedFilter === 'الكل' || selectedFilter === 'أناشيد') &&
          matchesSearch(w, searchQuery)
      ),
    [works, selectedFilter, searchQuery]
  );

  const quran = useMemo(
    () =>
      works.filter(
        (w) =>
          w.type === 'القرآن الكريم' &&
          (selectedFilter === 'الكل' || selectedFilter === 'القرآن الكريم') &&
          matchesSearch(w, searchQuery)
      ),
    [works, selectedFilter, searchQuery]
  );

  const apps = useMemo(
    () =>
      works.filter(
        (w) =>
          w.type === 'تطبيقات' &&
          (selectedFilter === 'الكل' || selectedFilter === 'تطبيقات') &&
          matchesSearch(w, searchQuery)
      ),
    [works, selectedFilter, searchQuery]
  );

  // FAVORITES VIEW
  if (selectedFilter === '❤️ المفضلة') {
    const list = (favoriteWorks ?? []).filter((w) => matchesSearch(w, searchQuery));
    if (list.length === 0) {
      return <FavoritesEmptyState accent={accent} onBrowseAll={onBrowseAll} />;
    }
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {list.map((work, i) => (
          <WorkCard
            key={`${work.name}-${i}`}
            work={work}
            accent={accent}
            isFavorite={isFavorite(work.name, work.link)}
            onToggleFavorite={() => toggleFavorite(work)}
            onTrack={(override) => trackClick(work, override)}
          />
        ))}
      </div>
    );
  }

  const showEmotionalShelves =
    selectedFilter !== 'القرآن الكريم' && selectedFilter !== 'تطبيقات';

  // Cards inside each shelf rotate every 30 minutes so the page feels fresh.
  // Anasheed / Quran / Apps keep their fixed order.
  const shelves = showEmotionalShelves
    ? SHELVES.map(({ key, theme }, shelfIndex) => {
        const items = filteredForShelves.filter((w) => classMap[w.name] === key);
        // 2 cards per column → rotate a full column at a time.
        const rotated = rotateList(items, (tick + shelfIndex) * 2);
        return { key, theme, items: rotated };
      })
    : [];

  // Wait for classifications so shelves never render in the wrong order first
  if (showEmotionalShelves && classLoading) {
    return <ShelvesSkeleton />;
  }

  const hasAny =
    shelves.some((s) => s.items.length > 0) ||
    anasheed.length > 0 ||
    quran.length > 0 ||
    apps.length > 0;

  if (!hasAny) {
    return <EmptyState />;
  }

  const shelfKey = (name: string) => `${accent}:${selectedFilter}:${name}:${tick}`;

  return (
    <div>
      {shelves.map(
        (s) =>
          s.items.length > 0 && (
            <ContentShelf
              key={s.key}
              theme={s.theme}
              works={s.items}
              accent={accent}
              storageKey={shelfKey(s.key)}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
              onTrack={trackClick}
            />
          )
      )}
      {anasheed.length > 0 && (
        <ContentShelf
          theme={NASHEED_THEME}
          works={anasheed}
          accent={accent}
          storageKey={shelfKey('anasheed')}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onTrack={trackClick}
        />
      )}
      {quran.length > 0 && !searchQuery && <ContinueSurah accent={accent} />}
      {quran.length > 0 && (
        <ContentShelf
          theme={QURAN_THEME}
          works={quran}
          accent={accent}
          storageKey={shelfKey('quran')}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onTrack={trackClick}
        />
      )}
      {apps.length > 0 && (
        <ContentShelf
          theme={APPS_THEME}
          works={apps}
          accent={accent}
          storageKey={shelfKey('apps')}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onTrack={trackClick}
        />
      )}
    </div>
  );

};

const ShelvesSkeleton = () => (
  <div className="space-y-8 mb-8">
    {Array.from({ length: 3 }).map((_, s) => (
      <div key={s}>
        <div className="h-5 w-40 bg-muted rounded-full animate-pulse mb-4" />
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-40 w-[78vw] sm:w-64 shrink-0 rounded-2xl bg-muted animate-pulse"
            />
          ))}
        </div>
      </div>
    ))}
  </div>
);

const EmptyState = () => (
  <div className="text-center py-16 text-gray-500">
    <div className="text-5xl mb-3">🔍</div>
    <p className="text-base font-medium">لا توجد أعمال مطابقة حالياً</p>
    <p className="text-sm mt-1">جرّب تغيير الفلتر أو كلمة البحث</p>
  </div>
);

const FAV_ACCENT: Record<AccentColor, { ring: string; text: string; btn: string; glow: string }> = {
  orange: {
    ring: 'ring-rayahen-orange/20 bg-rayahen-light-orange',
    text: 'text-rayahen-orange',
    btn: 'bg-rayahen-orange hover:bg-rayahen-orange/90 text-white',
    glow: 'bg-rayahen-orange/20',
  },
  green: {
    ring: 'ring-rayahen-green/20 bg-rayahen-light-green',
    text: 'text-rayahen-green',
    btn: 'bg-rayahen-green hover:bg-rayahen-green/90 text-white',
    glow: 'bg-rayahen-green/20',
  },
  blue: {
    ring: 'ring-rayahen-blue/20 bg-rayahen-light-blue',
    text: 'text-rayahen-blue',
    btn: 'bg-rayahen-blue hover:bg-rayahen-blue/90 text-white',
    glow: 'bg-rayahen-blue/20',
  },
};

const FavoritesEmptyState = ({
  accent = 'orange',
  onBrowseAll,
}: {
  accent?: AccentColor;
  onBrowseAll?: () => void;
}) => {
  const a = FAV_ACCENT[accent];
  return (
    <div className="text-center py-16 px-4 animate-fade-in">
      <div className="relative inline-flex items-center justify-center mb-6">
        <div className={`absolute inset-0 rounded-full blur-2xl ${a.glow} animate-pulse`} />
        <div className={`relative w-24 h-24 rounded-full flex items-center justify-center ring-8 ${a.ring}`}>
          <Heart className={`w-12 h-12 ${a.text} animate-pulse`} strokeWidth={2.2} />
        </div>
      </div>

      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
        قائمة المفضلة فارغة
      </h3>
      <p className="text-sm md:text-base text-gray-500 max-w-md mx-auto leading-relaxed mb-6">
        اضغط على أيقونة القلب{' '}
        <Heart className={`inline-block w-4 h-4 mx-1 align-text-bottom ${a.text}`} />{' '}
        بجانب أي عمل تحبّه لتحفظه هنا وتصل إليه بسرعة في أي وقت.
      </p>

      {onBrowseAll && (
        <button
          type="button"
          onClick={onBrowseAll}
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm md:text-base shadow-lg hover:shadow-xl hover:scale-[1.03] transition-all ${a.btn}`}
        >
          <span>تصفّح كل الأعمال</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

