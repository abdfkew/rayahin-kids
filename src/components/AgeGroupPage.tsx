import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Search } from 'lucide-react';
import { surahWorks } from '@/data/surahData';
import { useFavorites } from '@/hooks/useFavorites';
import { useClickTracking } from '@/hooks/useClickTracking';
import { StreamingWorksLayout } from '@/components/StreamingWorksLayout';
import { useScrollRestore } from '@/hooks/useScrollRestore';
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

  useScrollRestore(`AgeGroupPage-${slug}`);
  const [selectedFilter, setSelectedFilter] = useState<string>('الكل');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { favorites, isFavorite, toggleFavorite, favoritesCount } = useFavorites(ageGroup);
  const { trackClick } = useClickTracking(ageGroup);

  const allWorks: Work[] = [...pageWorks, ...surahWorks];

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
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://rayahin-kids.lovable.app';
  const canonicalUrl = `${origin}/${slug}`;
  const pageDescription = `${subtitle} - كرتون إسلامي، برامج تعليمية، أناشيد هادفة، فواصل مسلية`;


  return (
    <>
      <Helmet>
        <title>{`${title} - مبادرة رياحين`}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={`${title} - مبادرة رياحين`} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={`${title} - مبادرة رياحين`} />
        <meta name="twitter:description" content={pageDescription} />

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
                  item: origin,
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
      <div className={`min-h-screen ${accentLightBg}`}>
        <div className="max-w-6xl mx-auto px-4 py-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <Link to="/">
              <button
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                aria-label="رجوع"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <div>
              <h1 className={`text-xl font-bold ${accentColorClass}`}>{title}</h1>
              <p className="text-xs text-gray-500">{subtitle}</p>
            </div>
          </div>

          {/* Sticky search + filters */}
          <div className={`sticky top-0 z-20 ${accentStickyBg} backdrop-blur-md -mx-4 px-4 pt-2 pb-3 mb-4`}>
            <div className="relative mb-3 rounded-xl overflow-hidden">
              <Search className="absolute top-1/2 -translate-y-1/2 start-3 text-gray-400 w-4 h-4" />
              <input
                dir="rtl"
                type="search"
                aria-label="ابحث في الأعمال"
                placeholder="ابحث..."

                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full ps-10 pe-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-right placeholder:text-gray-400 focus:outline-none focus:ring-2 ${accentRing}`}
              />
            </div>

            <div className="flex flex-nowrap gap-2 overflow-x-auto scrollbar-hide pb-1 scroll-smooth">
              {['الكل', '❤️ المفضلة', 'كرتون', 'فاصل', 'برنامج', 'أناشيد', 'القرآن الكريم', 'تطبيقات'].map((filter) => {
                const active = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter)}
                    className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      active
                        ? `${accentColorClass} bg-white shadow-sm ring-2 ${accentRing}`
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                    aria-pressed={active}
                  >
                    {filter}
                    {filter === '❤️ المفضلة' && favoritesCount > 0 && (
                      <span className="ms-1 bg-red-500 text-white text-[10px] rounded-full px-1.5 py-0.5">
                        {favoritesCount}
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
            selectedFilter={selectedFilter}
            searchQuery={searchQuery}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
            trackClick={trackClick}
            favoriteWorks={favorites}
            onBrowseAll={() => setSelectedFilter('الكل')}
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
      </div>
    </>
  );
};

export default AgeGroupPage;
