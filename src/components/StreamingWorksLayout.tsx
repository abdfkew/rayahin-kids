import { useMemo } from 'react';
import { ArrowLeft, BookOpen, Heart } from 'lucide-react';
import { ContentShelf, ShelfTheme } from './ContentShelf';
import { WorkCardItem, WorkCard, AccentColor } from './WorkCard';
import type { Classification } from '@/hooks/useClassifications';
import { useRotationTick } from '@/hooks/useRotationTick';
import { rotateList } from '@/hooks/useScrollRestore';
import { Link, useLocation } from 'react-router-dom';
import { getLastSurah } from '@/lib/quranProgress';
import { buildViewUrl, isEmbeddableSite } from '@/lib/inSiteView';
import { normalizeArabicSearch, type CatalogFilter } from '@/lib/catalog';
import { workKey } from '@/lib/favorites';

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
    theme: { label: '🎈 واحة المرح والسرور', title: 'text-orange-800' },
  },
  {
    key: 'تربوي',
    theme: { label: '🌱 بستان القيم والأخلاق', title: 'text-emerald-800' },
  },
  {
    key: 'تعليمي',
    theme: { label: '🧠 منارة العلم والاكتشاف', title: 'text-blue-800' },
  },
  {
    key: 'ديني',
    theme: { label: '🕌 رياض الإيمان والقرآن', title: 'text-emerald-700' },
  },
];

const NASHEED_THEME: ShelfTheme = {
  label: '🎵 الأناشيد',
  title: 'text-purple-800',
};

const QURAN_THEME: ShelfTheme = {
  label: '📖 القرآن الكريم',
  title: 'text-emerald-700',
};

const APPS_THEME: ShelfTheme = {
  label: '📱 التطبيقات',
  title: 'text-blue-800',
};

interface StreamingWorksLayoutProps {
  works: WorkCardItem[];
  classMap: ReadonlyMap<string, Classification>;
  classLoading: boolean;
  selectedFilter: CatalogFilter;
  searchQuery: string;
  isFavorite: (name: string, link: string) => boolean;
  toggleFavorite: (work: WorkCardItem) => void;
  trackClick: (work: WorkCardItem, overrideLink?: string) => void;
  favoriteWorks?: WorkCardItem[];
  /** Accent color used by all child cards (matches the page's age-group color) */
  accent?: AccentColor;
  /** Called when the user clicks the "browse all" CTA on the empty favorites state */
  onBrowseAll?: () => void;
  onClearSearch: () => void;
}

const matchesSearch = (work: WorkCardItem, query: string) =>
  !query || normalizeArabicSearch(work.name).includes(query) ||
  normalizeArabicSearch(work.description).includes(query);

export const StreamingWorksLayout = ({
  works,
  classMap,
  classLoading,
  selectedFilter,
  searchQuery,
  isFavorite,
  toggleFavorite,
  trackClick,
  favoriteWorks,
  accent = 'orange',
  onBrowseAll,
  onClearSearch,
}: StreamingWorksLayoutProps) => {
  const tick = useRotationTick();
  const query = normalizeArabicSearch(searchQuery);
  const filtered = useMemo(() => works.filter((work) =>
    (!('type' in selectedFilter) || work.type === selectedFilter.type) &&
    matchesSearch(work, query),
  ), [works, selectedFilter, query]);

  if (selectedFilter.id === 'favorites') {
    if (!favoriteWorks?.length) return <FavoritesEmptyState accent={accent} onBrowseAll={onBrowseAll} />;
    const list = favoriteWorks.filter((work) => matchesSearch(work, query));
    if (!list.length) return <EmptyState onClearSearch={onClearSearch} />;

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {list.map((work) => (
          <WorkCard
            key={workKey(work)}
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

  const regularWorks = filtered.filter((work) =>
    work.type !== 'أناشيد' && work.type !== 'القرآن الكريم' && work.type !== 'تطبيقات',
  );
  const loadingShelves = classLoading && regularWorks.length > 0;
  const classifiedShelves = loadingShelves ? [] : SHELVES.map(({ key, theme }, index) => ({
    key,
    theme,
    items: rotateList(regularWorks.filter((work) => classMap.get(work.name) === key), (tick + index) * 2),
  }));

  const shelves = [
    ...classifiedShelves,
    {
      key: 'other',
      theme: { label: 'أعمال أخرى', title: 'text-gray-800' },
      items: loadingShelves ? [] : regularWorks.filter((work) => !classMap.has(work.name)),
    },
    { key: 'anasheed', theme: NASHEED_THEME, items: filtered.filter((work) => work.type === 'أناشيد') },
    { key: 'quran', theme: QURAN_THEME, items: filtered.filter((work) => work.type === 'القرآن الكريم') },
    { key: 'apps', theme: APPS_THEME, items: filtered.filter((work) => work.type === 'تطبيقات') },
  ].filter((shelf) => shelf.items.length > 0);

  if (!loadingShelves && !shelves.length) {
    return <EmptyState onClearSearch={query ? onClearSearch : undefined} />;
  }

  return (
    <div>
      {loadingShelves && <ShelvesSkeleton />}
      {shelves.map(({ key, theme, items }) => (
        <div key={key}>
          {key === 'quran' && !query && <ContinueSurah accent={accent} />}
          <ContentShelf
            theme={theme}
            works={items}
            accent={accent}
            storageKey={`${accent}:${selectedFilter.label}:${key}:${tick}`}
            searchQuery={query}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            onTrack={trackClick}
          />
        </div>
      ))}
    </div>
  );
};

const ShelvesSkeleton = () => (
  <div className="space-y-8 mb-8" role="status">
    <span className="sr-only">جارٍ تحميل تصنيفات الأعمال…</span>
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

const EmptyState = ({ onClearSearch }: { onClearSearch?: () => void }) => (
  <div className="text-center py-12 text-gray-700" role="status">
    <div className="text-4xl mb-3" aria-hidden="true">🔍</div>
    <p className="text-base font-medium">لا توجد أعمال مطابقة حالياً</p>
    <p className="text-sm mt-1">جرّب تغيير الفلتر أو كلمة البحث</p>
    {onClearSearch && (
      <button type="button" onClick={onClearSearch} className="mt-4 min-h-11 rounded-xl border bg-white px-4 text-sm font-bold">
        مسح البحث
      </button>
    )}
  </div>
);

const FAV_ACCENT: Record<AccentColor, { ring: string; text: string; btn: string; glow: string }> = {
  orange: {
    ring: 'ring-rayahen-orange/20 bg-rayahen-light-orange',
    text: 'text-rayahen-orange',
    btn: 'bg-orange-800 hover:bg-orange-900 text-white',
    glow: 'bg-rayahen-orange/20',
  },
  green: {
    ring: 'ring-rayahen-green/20 bg-rayahen-light-green',
    text: 'text-rayahen-green',
    btn: 'bg-emerald-800 hover:bg-emerald-900 text-white',
    glow: 'bg-rayahen-green/20',
  },
  blue: {
    ring: 'ring-rayahen-blue/20 bg-rayahen-light-blue',
    text: 'text-rayahen-blue',
    btn: 'bg-blue-800 hover:bg-blue-900 text-white',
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

