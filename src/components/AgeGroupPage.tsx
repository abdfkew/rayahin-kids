import { useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Search, X } from 'lucide-react';
import { surahWorks } from '@/data/surahData';
import { useFavorites } from '@/hooks/useFavorites';
import { useClickTracking } from '@/hooks/useClickTracking';
import { useClassifications } from '@/hooks/useClassifications';
import { StreamingWorksLayout } from '@/components/StreamingWorksLayout';
import { useScrollRestore } from '@/hooks/useScrollRestore';
import { CATALOG_FILTERS, getCatalogFilter } from '@/lib/catalog';
import { SITE_URL } from '@/lib/site';
import type { Work } from '@/types/work';
import type { AccentColor } from '@/components/WorkCard';

export interface AgeGroupPageConfig {
  ageGroup: string;
  accent: AccentColor;
  accentColorClass: string;
  accentLightBg: string;
  accentStickyBg: string;
  accentRing: string;
  title: string;
  subtitle: string;
  slug: string;
  statsGradient: string;
  works: Work[];
}

interface AgeGroupPageProps {
  config: AgeGroupPageConfig;
}

const AgeGroupPage = ({ config }: AgeGroupPageProps) => {
  const {
    ageGroup,
    accent,
    accentColorClass,
    accentLightBg,
    accentStickyBg,
    accentRing,
    title,
    subtitle,
    slug,
    statsGradient,
    works: pageWorks,
  } = config;

  const [params, setParams] = useSearchParams();
  const selectedFilter = getCatalogFilter(params.get('filter'));
  const searchQuery = params.get('q') ?? '';
  const searchInput = useRef<HTMLInputElement>(null);
  const { favorites, isFavorite, toggleFavorite } = useFavorites(ageGroup);
  const { trackClick } = useClickTracking(ageGroup);
  const { map, loading } = useClassifications();
  const withoutClassification = ['favorites', 'nasheed', 'quran', 'apps'].includes(selectedFilter.id);
  const filterSuffix = selectedFilter.id === 'all' ? '' : `:${selectedFilter.id}`;
  useScrollRestore(`AgeGroupPage-${slug}${filterSuffix}`, !loading || withoutClassification);

  const allWorks = useMemo(() => [...pageWorks, ...surahWorks], [pageWorks]);

  function updateFilters(updates: { q?: string; filter?: string }) {
    const next = new URLSearchParams(params);
    for (const [name, value] of Object.entries(updates)) {
      if (value) next.set(name, value);
      else next.delete(name);
    }
    setParams(next, { replace: true });
  }

  function clearSearch() {
    updateFilters({ q: '' });
    searchInput.current?.focus();
  }

  const getStats = () => {
    const cartoon = allWorks.filter((w) => w.type === 'كرتون').length;
    const segments = allWorks.filter((w) => w.type === 'فاصل').length;
    const programs = allWorks.filter((w) => w.type === 'برنامج').length;
    const songs = allWorks.filter((w) => w.type === 'أناشيد').length;
    const apps = allWorks.filter((w) => w.type === 'تطبيقات').length;
    const surahs = allWorks.filter((w) => w.type === 'القرآن الكريم').length;
    return { cartoon, segments, programs, songs, apps, surahs };
  };

  const stats = getStats();
  const canonicalUrl = `${SITE_URL}/${slug}`;

  return (
    <>
      <Helmet>
        <title>{`${title} - مبادرة رياحين`}</title>
        <meta
          name="description"
          content={`${subtitle} - كرتون إسلامي، برامج تعليمية، أناشيد هادفة، فواصل مسلية`}
        />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: title,
            description: subtitle,
            url: canonicalUrl,
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'الرئيسية',
                  item: SITE_URL,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: title,
                },
              ],
            },
          })}
        </script>
      </Helmet>
      <main className={`min-h-screen ${accentLightBg}`}>
        <div className="max-w-6xl mx-auto px-4 py-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <Link
              to="/"
              className="size-11 shrink-0 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
              aria-label="رجوع"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div>
              <h1 className={`text-xl font-bold ${accentColorClass}`}>{title}</h1>
              <p className="text-sm text-gray-700">{subtitle}</p>
            </div>
          </div>

          {/* Sticky search + filters */}
          <div className={`sticky top-0 z-20 ${accentStickyBg} backdrop-blur-md -mx-4 px-4 pt-2 pb-3 mb-4`}>
            <div className="relative mb-3">
              <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3 text-gray-500 w-4 h-4" aria-hidden="true" />
              <input
                ref={searchInput}
                type="search"
                aria-label="ابحث في الأعمال"
                placeholder="ابحث في الأعمال…"
                value={searchQuery}
                onChange={(e) => updateFilters({ q: e.target.value })}
                className="w-full ps-10 pe-12 min-h-11 bg-white border border-gray-300 rounded-xl text-sm text-right placeholder:text-gray-500 [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="absolute end-0 top-0 size-11 flex items-center justify-center rounded-xl text-gray-700 hover:bg-gray-50"
                  aria-label="مسح البحث"
                  onClick={clearSearch}
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div role="group" aria-label="نوع المحتوى" className="flex flex-wrap gap-2 pb-1">
              {CATALOG_FILTERS.map((filter) => {
                const active = selectedFilter.id === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => updateFilters({ filter: filter.id === 'all' ? '' : filter.id })}
                    className={`min-h-10 px-3 sm:px-4 rounded-full text-sm font-medium transition-colors ${
                      active
                        ? `${accentColorClass} bg-white shadow-sm ring-2 ${accentRing}`
                        : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                    aria-pressed={active}
                  >
                    {filter.label}
                    {filter.id === 'favorites' && favorites.length > 0 && (
                      <span className="ms-1 bg-red-700 text-white text-xs rounded-full px-1.5 py-0.5">
                        {favorites.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Streaming Platform Layout */}
          <StreamingWorksLayout
            works={allWorks}
            classMap={map}
            classLoading={loading}
            selectedFilter={selectedFilter}
            searchQuery={searchQuery}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
            trackClick={trackClick}
            favoriteWorks={favorites}
            onBrowseAll={() => updateFilters({ filter: '', q: '' })}
            onClearSearch={clearSearch}
            accent={accent}
          />

          {/* Statistics */}
          <Card className={statsGradient}>
            <CardHeader>
              <CardTitle className="text-center">إحصائيات المحتوى</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-rayahen-orange">{stats.cartoon}</div>
                  <div className="text-sm text-muted-foreground">كرتون</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-rayahen-blue">{stats.segments}</div>
                  <div className="text-sm text-muted-foreground">فواصل</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-rayahen-green">{stats.programs}</div>
                  <div className="text-sm text-muted-foreground">برامج</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-rayahen-yellow">{stats.songs}</div>
                  <div className="text-sm text-muted-foreground">أناشيد</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">{stats.surahs}</div>
                  <div className="text-sm text-muted-foreground">القرآن الكريم</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-rayahen-purple">{stats.apps}</div>
                  <div className="text-sm text-muted-foreground">تطبيقات</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
};

export default AgeGroupPage;
