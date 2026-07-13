import { useMemo } from 'react';
import { Heart, ArrowLeft } from 'lucide-react';
import { ContentShelf, ShelfTheme } from './ContentShelf';
import { WorkCardItem, WorkCard, AccentColor } from './WorkCard';
import { useClassifications, Classification } from '@/hooks/useClassifications';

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
  const { map: classMap } = useClassifications();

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

  const shelves = showEmotionalShelves
    ? SHELVES.map(({ key, theme }) => {
        const items = filteredForShelves.filter((w) => classMap[w.name] === key);
        return { key, theme, items };
      })
    : [];

  const hasAny =
    shelves.some((s) => s.items.length > 0) ||
    anasheed.length > 0 ||
    quran.length > 0 ||
    apps.length > 0;

  if (!hasAny) {
    return <EmptyState />;
  }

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
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onTrack={trackClick}
        />
      )}
      {quran.length > 0 && (
        <ContentShelf
          theme={QURAN_THEME}
          works={quran}
          accent={accent}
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
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onTrack={trackClick}
        />
      )}
    </div>
  );
};

const EmptyState = () => (
  <div className="text-center py-16 text-gray-500">
    <div className="text-5xl mb-3">🔍</div>
    <p className="text-base font-medium">لا توجد أعمال مطابقة حالياً</p>
    <p className="text-sm mt-1">جرّب تغيير الفلتر أو كلمة البحث</p>
  </div>
);
