import { useMemo } from 'react';
import { ContentShelf, ShelfTheme } from './ContentShelf';
import { WorkCardItem } from './WorkCard';
import { useClassifications, Classification } from '@/hooks/useClassifications';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Heart } from 'lucide-react';

const SHELVES: Array<{ key: Classification; theme: ShelfTheme }> = [
  {
    key: 'ترفيهي',
    theme: {
      label: '🎈 واحة المرح والسرور',
      title: 'text-rayahen-orange',
      bg: 'bg-gradient-to-br from-rayahen-light-orange/80 to-rayahen-light-red/60',
    },
  },
  {
    key: 'تربوي',
    theme: {
      label: '🌱 بستان القيم والأخلاق',
      title: 'text-rayahen-green',
      bg: 'bg-gradient-to-br from-rayahen-light-green/80 to-rayahen-light-blue/60',
    },
  },
  {
    key: 'تعليمي',
    theme: {
      label: '🧠 منارة العلم والاكتشاف',
      title: 'text-rayahen-blue',
      bg: 'bg-gradient-to-br from-rayahen-light-blue/80 to-rayahen-light-purple/60',
    },
  },
  {
    key: 'ديني',
    theme: {
      label: '🕌 رياض الإيمان والقرآن',
      title: 'text-emerald-700',
      bg: 'bg-gradient-to-br from-emerald-100/80 to-rayahen-light-green/60',
    },
  },
];

const NASHEED_THEME: ShelfTheme = {
  label: '🎵 الأناشيد',
  title: 'text-rayahen-purple',
  bg: 'bg-gradient-to-br from-rayahen-light-purple/80 to-rayahen-light-orange/60',
};

const QURAN_THEME: ShelfTheme = {
  label: '📖 القرآن الكريم',
  title: 'text-emerald-700',
  bg: 'bg-gradient-to-br from-emerald-100/80 to-rayahen-light-green/60',
};

const APPS_THEME: ShelfTheme = {
  label: '📱 التطبيقات',
  title: 'text-rayahen-blue',
  bg: 'bg-gradient-to-br from-rayahen-light-blue/80 to-rayahen-light-purple/60',
};

interface StreamingWorksLayoutProps {
  /** All works passed from the page (already merged with surahs / apps). */
  works: WorkCardItem[];
  /** What the user picked from the top filters: 'الكل' | 'كرتون' | 'فاصل' | 'برنامج' | 'أناشيد' | 'القرآن الكريم' | 'تطبيقات' | '❤️ المفضلة' */
  selectedFilter: string;
  /** Free-text search */
  searchQuery: string;
  /** Favorites helpers from the page */
  isFavorite: (name: string, link: string) => boolean;
  toggleFavorite: (work: WorkCardItem) => void;
  /** Click tracker */
  trackClick: (work: WorkCardItem, overrideLink?: string) => void;
  /** Already-filtered list for special views (favorites, surahs, apps) — falls back to `works` */
  favoriteWorks?: WorkCardItem[];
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
}: StreamingWorksLayoutProps) => {
  const { map: classMap } = useClassifications();

  // Special standalone categories — keep their own simple grid view.
  const isSpecial =
    selectedFilter === 'القرآن الكريم' ||
    selectedFilter === 'تطبيقات' ||
    selectedFilter === '❤️ المفضلة';

  const filteredForShelves = useMemo(() => {
    return works.filter((w) => {
      // Skip special types from the shelf system
      if (w.type === 'القرآن الكريم' || w.type === 'تطبيقات') return false;
      // Apply type filter (cartoon / segment / program). Anasheed shown in its own shelf.
      if (selectedFilter === 'كرتون' && w.type !== 'كرتون') return false;
      if (selectedFilter === 'فاصل' && w.type !== 'فاصل') return false;
      if (selectedFilter === 'برنامج' && w.type !== 'برنامج') return false;
      // When the user picks "أناشيد", we only show the anasheed shelf (handled below).
      if (selectedFilter === 'أناشيد' && w.type !== 'أناشيد') return false;
      // For "الكل" and the type filters above, anasheed get their own shelf (skip from 4 main shelves)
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

  // Quran & Apps lists (shown as shelves in 'all' view + their dedicated filters)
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

  // ---------- FAVORITES VIEW (kept as simple grid) ----------
  if (selectedFilter === '❤️ المفضلة') {
    const list = (favoriteWorks ?? []).filter((w) => matchesSearch(w, searchQuery));
    return <SimpleGrid works={list} isFavorite={isFavorite} toggleFavorite={toggleFavorite} trackClick={trackClick} />;
  }

  // ---------- SHELVES VIEW ----------
  // Hide the 4 emotional shelves when user is filtering specifically for Quran or Apps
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
    return (
      <div className="text-center py-16 text-muted-foreground">
        لا توجد أعمال مطابقة حالياً.
      </div>
    );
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
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onTrack={trackClick}
        />
      )}
      {quran.length > 0 && (
        <ContentShelf
          theme={QURAN_THEME}
          works={quran}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onTrack={trackClick}
        />
      )}
      {apps.length > 0 && (
        <ContentShelf
          theme={APPS_THEME}
          works={apps}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onTrack={trackClick}
        />
      )}
    </div>
  );
};

// ----- Simple grid for favorites / surahs / apps (no shelves) -----
const getTypeColor = (type: string) => {
  switch (type) {
    case 'كرتون':
      return 'bg-rayahen-orange text-white';
    case 'فاصل':
      return 'bg-rayahen-blue text-white';
    case 'برنامج':
      return 'bg-rayahen-green text-white';
    case 'أناشيد':
      return 'bg-rayahen-yellow text-foreground';
    case 'القرآن الكريم':
      return 'bg-emerald-600 text-white';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const SimpleGrid = ({
  works,
  isFavorite,
  toggleFavorite,
  trackClick,
}: {
  works: WorkCardItem[];
  isFavorite: (name: string, link: string) => boolean;
  toggleFavorite: (work: WorkCardItem) => void;
  trackClick: (work: WorkCardItem, overrideLink?: string) => void;
}) => {
  if (works.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">لا توجد أعمال لعرضها.</div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {works.map((work, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow relative">
          <button
            onClick={() => toggleFavorite(work)}
            className="absolute top-3 left-3 z-10 p-1.5 rounded-full hover:bg-muted transition-colors"
            aria-label={isFavorite(work.name, work.link) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                isFavorite(work.name, work.link)
                  ? 'fill-red-500 text-red-500'
                  : 'text-muted-foreground hover:text-red-400'
              }`}
            />
          </button>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start gap-2 pr-0 pl-8">
              <CardTitle className="text-lg leading-tight">{work.name}</CardTitle>
              <Badge className={getTypeColor(work.type)}>{work.type}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">{work.description}</p>
            {work.type === 'تطبيقات' ? (
              <div className="flex gap-2">
                <Button asChild className="flex-1" variant="outline">
                  <a
                    href={work.androidLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                    onClick={() => trackClick(work, work.androidLink)}
                  >
                    <ExternalLink className="h-4 w-4" />
                    تنزيل للآندرويد
                  </a>
                </Button>
                <Button asChild className="flex-1" variant="outline">
                  <a
                    href={work.iosLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                    onClick={() => trackClick(work, work.iosLink)}
                  >
                    <ExternalLink className="h-4 w-4" />
                    تنزيل للأيفون
                  </a>
                </Button>
              </div>
            ) : (
              <Button asChild className="w-full" variant="outline">
                <a
                  href={work.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                  onClick={() => trackClick(work)}
                >
                  <ExternalLink className="h-4 w-4" />
                  مشاهدة العمل
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
