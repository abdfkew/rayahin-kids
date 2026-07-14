import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, Search, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { surahWorks } from '@/data/surahData';
import { useFavorites } from '@/hooks/useFavorites';
import { useClickTracking } from '@/hooks/useClickTracking';
import { StreamingWorksLayout } from '@/components/StreamingWorksLayout';
import { ColorLearnButton } from '@/components/ColorLearnButton';

// Type definitions
interface Work {
  name: string;
  description: string;
  link: string;
  androidLink?: string;
  iosLink?: string;
  type: 'كرتون' | 'فاصل' | 'برنامج' | 'أناشيد' | 'تطبيقات' | 'القرآن الكريم';
}

const AgeGroup3to5 = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('الكل');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { favorites, isFavorite, toggleFavorite, favoritesCount } = useFavorites('3-5');
  const { trackClick } = useClickTracking('3-5');
  const works: Work[] = [
    {
      name: 'برنامج مسرح الأرقام',
      description: 'برنامج قصير لتعليم الأرقام.',
      link: 'https://youtube.com/playlist?list=PLTGSSq2WLzX-e9ohcWN-p2depQam7bwqu&si=LS4pLjuZd5sHnuLJ',
      type: 'برنامج'
    },
    {
      name: 'برنامج لغة الضاد',
      description: 'برنامج قصير لتعليم الحروف.',
      link: 'https://youtube.com/playlist?list=PLTGSSq2WLzX_isiRIQthMpYg0H32R7M1T&si=D9fLd8pIuDaalycq',
      type: 'برنامج'
    },
    {
      name: 'برنامج عالم الأصوات',
      description: 'برنامج قصير للتعرف على الأصوات المتنوعة.',
      link: 'https://youtube.com/playlist?list=PLTGSSq2WLzX9nl9b9KNTaYSDoy1V7Ank7&si=2xi1t4hA4b0GPfb5',
      type: 'برنامج'
    },
    {
      name: 'فاصل أذكاري',
      description: 'في حدود الدقيقة لكل مقطع، يتضمن كل مرة ذكر مناسبة محددة.',
      link: 'https://youtube.com/playlist?list=PLTGSSq2WLzX8Q0s1TJJjc1riE9YlBEAdw&si=Lfh5HylOgACisfhF',
      type: 'فاصل'
    },
    {
      name: 'كرتون حكايات قصيرة',
      description: 'قصص متنوعة باللغة الفصحى بشكل مسموع ومقروء.',
      link: 'https://youtube.com/playlist?list=PLIPFGKUJIZPwWgIp8M_L2SfnP5FukFRwo&si=0S6NPGC3OxdaoqCD',
      type: 'كرتون'
    },
    {
      name: 'برنامج رسمتي',
      description: 'برنامج قصير يتضمن رسمة كل حلقة مع خطوات رسمها.',
      link: 'https://youtube.com/playlist?list=PLIo-eUnfwxPgJ9skYpcssLUArfSfkZ2_7&si=Phibvb0R77-ULj-y',
      type: 'برنامج'
    },
    {
      name: 'كرتون تامر وتمورة',
      description: 'كرتون تعليمي لبعض الآداب الإسلامية والعامة بلغة فصحى سهلة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWSliUvxr5M916aCCVSuY2Xs&si=InJwix064u6xkAfD',
      type: 'كرتون'
    },
    {
      name: 'كرتون أصحاب تيمو',
      description: 'أصحاب تيمو مواقف وأحداث مسلية وهادفة.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWQeM2BFYIVTov0-3dG7VTXu&si=PYqhWHYc6sBffnUR',
      type: 'كرتون'
    },
    {
      name: 'كرتون سكاكر',
      description: 'كرتون تعليمي ترفيهي.',
      link: 'https://youtube.com/playlist?list=PLkCl7h8FSnn1g7BbVb0CXlU9VAXUpSVw8&si=Gk_rr2-UDuigu6Vw',
      type: 'كرتون'
    },
    {
      name: 'كرتون مجود يتعلم القرآن',
      description: 'مع شيخة يتعلم مجود سورة من القرآن وتحدث مع أسرته مواقف يستفيد منها.',
      link: 'https://youtube.com/playlist?list=PLr3vq-VXb1i0PlfQnlEStLZzRPVmqA8fG&si=RS0QRdQY30E3yNfo',
      type: 'كرتون'
    },
    {
      name: 'كرتون كوكو',
      description: 'مغامرات كوكو وأصدقائه.',
      link: 'https://youtube.com/playlist?list=PLXwxOOvc-bxJis41mhFC4vU1gmXmrOEf5&si=-ZKF-8Vgv3df1iaT',
      type: 'كرتون'
    },
    {
      name: 'كرتون كوالا',
      description: 'كرتون مدبلج بطريقة تجعله مفيدًا، توجد عدة مقاطع في كل مقطع عدة حلقات ويكتفى بواحدة.',
      link: 'https://youtube.com/playlist?list=PLJ1GltoI8ofd1dxqim6aBiCfsNKPZfKUH&si=Y9cxTrLBhSpl_12I',
      type: 'كرتون'
    },
    {
      name: 'كرتون كوالا حلقات منفصلة',
      description: 'كرتون كوالا حلقات منفصلة.',
      link: 'https://t.me/+hS-XCOOOTsQ5MzRk',
      type: 'كرتون'
    },
    {
      name: 'كرتون كتكت والأصدقاء',
      description: 'كرتون كتكت والأصدقاء.',
      link: 'https://t.me/+fhHm-MjK8AEwZWY0',
      type: 'كرتون'
    },
    {
      name: 'كرتون قصص الحيوان',
      description: 'في كل حلقة يروي الجد لزيدو إحدى القصص من القرآن، العمل أسلوبه سهل.',
      link: 'https://youtube.com/playlist?list=PLtcnX4DLfL4xW5CiPnudikN7gOzR5THSR&si=C8hcVDe98PnMF-Xk',
      type: 'كرتون'
    },
    {
      name: 'برنامج علم طفلك مع زيدو',
      description: 'مواضيع تعليمية إسلامية منوعة بشكل سهل.',
      link: 'https://youtube.com/playlist?list=PLXwTDEZdV1jqVaULldR55Rph2pOUzXQEa&si=sT87pyvImurMKL4Y',
      type: 'برنامج'
    },
    {
      name: 'فاصل ماذا أفعل',
      description: 'يواجه مجود أحداث يحتار فيها ما التصرف المناسب.',
      link: 'https://youtube.com/playlist?list=PL921qE6zItpyyFSvr-YfeEaxosyvBgNTx&si=pe6Y9ZHSKWsObf5e',
      type: 'فاصل'
    },
    {
      name: 'فاصل علمني حبيبي',
      description: 'أدعية وأذكار.',
      link: 'https://youtube.com/playlist?list=PL2FHgXGj7iLXi7XTU19mSH1uQTfncvMIJ&si=D5uyAJgdJ3QUGGef',
      type: 'فاصل'
    },
    {
      name: 'الأناشيد',
      description: 'مجموعة منوعة من الأناشيد المخصصة لهذه الفئة العمرية.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWTBAxdFE-e-2bpJQmtnbfaO&si=nFibdvQLHc4HC_1A',
      type: 'أناشيد'
    },
    {
      name: 'كرتون معاذ والأصدقاء',
      description: 'كرتون معاذ والأصدقاء.',
      link: 'https://youtube.com/playlist?list=PL2Otts-WVUlw8-6amHwpBC3-cl1GbKWBU&si=dMQ7gwkcF_pxHnw-',
      type: 'كرتون'
    },
    {
      name: 'برنامج أسماء الله الحسنى',
      description: 'سلسلة تبسط معاني أسماء الله الحسنى بأسلوب إيماني ورائع للصغار.',
      link: 'https://youtube.com/playlist?list=PLcitu3ZrbYgRXYg5_q5LTJHFeinSnXZc6&si=z3lNaBHLmRR-F1s-',
      type: 'برنامج'
    },
    {
      name: 'أدعية وأذكار مع عدنان',
      description: 'للأطفال الصغار  سلسلة الأدعية والأذكار مع عدنان معلم القرآن.',
      link: 'https://youtube.com/playlist?list=PLkCl7h8FSnn3QwU6RzaD1qzjPA7zFyXkj&si=QyqF6fj2o8jP2w_Z',
      type: 'فاصل'
    },
    {
      name: 'كرتون عالم باسل',
      description: 'برنامج رسوم متحركة تعليمي وترفيهي، ويسعى لتقديم معلومات وقيم مفيدة بطريقة ممتعة للأطفال.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRLdXQe7PsEbRVopIOHiPPc&feature=shared',
      type: 'كرتون'
    },
    {
      name: 'مجموعة أناشيد عالم باسل',
      description: 'مجموعة أناشيد مسلية وهادفة من عالم باسل.',
      link: 'https://youtube.com/playlist?list=PL9IvgYFQrMWRWGFmyMg9amc5P25-0GZ-o&feature=shared',
      type: 'أناشيد'
    },
    // Applications
    {
      name: 'تطبيق سالم',
      description: 'تطبيق يستهدف تعليم الأطفال كيفية نطق الحروف والكلمات العربية حتى الوصول إلى تعليم تلاوة سورة الفاتحة .. وذلك في إطار قصصي مشوق وممتع للأطفال ، مع استخدام أحدث ما توصلت إليه تقنيات الذكاء الاصطناعي للتعرف على الصوت (  Speech Recognition )  مع التصحيح الآلي للطفل عند قراءته للحروف الكلمات أو عند تلاوته لسورة الفاتحة',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=com.tafseer.salem',
      iosLink: 'https://apps.apple.com/sa/app/%D8%B3%D8%A7%D9%84%D9%85-salem/id1623387105?l=ar',
      type: 'تطبيقات'
    },
    {
      name: 'تطبيق عدنان معلم القرآن',
      description: 'هو برنامج تعليمي موجه للأطفال يهدف إلى تعليمهم قراءة القرآن الكريم وحفظه وتجويده بطريقة تفاعلية وممتعة، من خلال الاستماع والتكرار والرسوم المتحركة والألعاب التعليمية، مما يجعل تعلم القرآن تجربة مشوقة وسهلة الفهم للصغار.',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=com.tagmedia.adnan',
      iosLink: 'https://apps.apple.com/us/app/%D8%B9%D8%AF%D9%86%D8%A7%D9%86-%D9%85%D8%B9%D9%84%D9%85-%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86/id565905501',
      type: 'تطبيقات'
    },
    {
      name: 'تطبيق تعليم الأطفال الوضوء و الصلاة',
      description: 'يهدف إلى تعليم الأطفال صفة الوضوء والصلاة بأسلوب مبسط وعرض جذاب، يشمل مجموعة من الوسائط الإلكترونية والرسومات والتدريبات التي تسهل وتقرب الفهم للمسلم الصغير. هذا وقد احتوى التطبيق على عرض مرئي لتعليم الوضوء، وآخر لتعليم الصلاة حسب الصلوات الخمس.',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=com.zadgroup.salahkidsedu',
      iosLink: 'https://apps.apple.com/us/app/%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A7%D9%84%D8%A3%D8%B7%D9%81%D8%A7%D9%84-%D8%A7%D9%84%D9%88%D8%B6%D9%88%D8%A1-%D9%88-%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9/id513666601',
      type: 'تطبيقات'
    },
    {
      name: 'لعبة قدوتي',
      description: 'منصة تفاعلية تهدف إلى تعليم النشء واليافعين السيرة النبوية بطريقة شيقة ونافعة؛ تعزز لديهم عمق التعرف على شخصية النبي صلى الله عليه وسلم وعظيم منزلته عن الله عز وجل، وما اختصه به من شمائل وخصائص؛ لتملأ قلوبهم حبا له وتحثهم على اتباع سنته والتخلق بأخلاقه',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=net.qudwaty.app',
      iosLink: 'https://apps.apple.com/kw/app/qudwaty/id6711348873',
      type: 'تطبيقات'
    },
    {
      name: 'لعبة كنز الأثاب',
      description: 'انضم إلى مغامرة مثيرة في كنز الأثاب، لعبة سردية شيقة تتبع رحلة ثلاثة أبطال شبان. استكشف وتعرف على شخصيات رائعة بينما تساعدهم في اكتشاف وحل ألعاب مسلية.',
      link: '',
      androidLink: 'https://play.google.com/store/apps/details?id=com.zadgroup.sacredfig',
      iosLink: 'https://apps.apple.com/sa/app/kanz-al-athab/id6447755919',
      type: 'تطبيقات'
    }
  ];


  // Combine regular works with surah works
  const allWorks: Work[] = [...works, ...surahWorks];

  const filteredWorks = (() => {
    if (selectedFilter === '❤️ المفضلة') {
      // Show ALL favorites from all age groups
      return favorites.filter(work => {
        const matchesSearch = searchQuery === '' || 
          work.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          work.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
      });
    }
    return allWorks.filter(work => {
      const matchesFilter = selectedFilter === 'الكل' || work.type === selectedFilter;
      const matchesSearch = searchQuery === '' || 
        work.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        work.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  })();

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'كرتون': return 'bg-rayahen-orange text-white';
      case 'فاصل': return 'bg-rayahen-blue text-white';
      case 'برنامج': return 'bg-rayahen-green text-white';
      case 'أناشيد': return 'bg-rayahen-yellow text-foreground';
      case 'القرآن الكريم': return 'bg-emerald-600 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStats = () => {
    const cartoon = allWorks.filter(work => work.type === 'كرتون').length;
    const segments = allWorks.filter(work => work.type === 'فاصل').length;
    const programs = allWorks.filter(work => work.type === 'برنامج').length;
    const songs = allWorks.filter(work => work.type === 'أناشيد').length;
    const apps = allWorks.filter(work => work.type === 'تطبيقات').length;
    const surahs = allWorks.filter(work => work.type === 'القرآن الكريم').length;
    return { cartoon, segments, programs, songs, apps, surahs };
  };

  const stats = getStats();

  return (
    <>
      <Helmet>
        <title>الفئة العمرية 3-5 سنوات - مبادرة رياحين</title>
        <meta name="description" content="محتوى تعليمي وترفيهي مناسب للأطفال الصغار من 3-5 سنوات - كرتون إسلامي، برامج تعليمية، أناشيد هادفة، فواصل مسلية" />
        <link rel="canonical" href="https://rayahin-kids.lovable.app/age-3-5" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "الفئة العمرية 3-5 سنوات",
            "description": "محتوى تعليمي وترفيهي مناسب للأطفال الصغار - كرتون، أناشيد، فواصل تعليمية",
            "url": "https://rayahin-kids.lovable.app/age-3-5",
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [{
                "@type": "ListItem",
                "position": 1,
                "name": "الرئيسية",
                "item": "https://rayahin-kids.lovable.app"
              }, {
                "@type": "ListItem",
                "position": 2,
                "name": "الفئة العمرية 3-5 سنوات"
              }]
            }
          })}
        </script>
      </Helmet>
      <div className="min-h-screen bg-rayahen-light-orange/40">
        <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <Link to="/">
            <button
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              aria-label="رجوع"
            >
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-rayahen-orange">الفئة العمرية 3-5 سنوات</h1>
            <p className="text-xs text-gray-500">محتوى تعليمي وترفيهي مناسب للأطفال الصغار</p>
          </div>
        </div>

        {/* Sticky search + filters */}
        <div className="sticky top-0 z-20 bg-rayahen-light-orange/70 backdrop-blur-md -mx-4 px-4 pt-2 pb-3 mb-4">
          <div className="relative mb-3 rounded-xl overflow-hidden">
            <Search className="absolute top-1/2 -translate-y-1/2 start-3 text-gray-400 w-4 h-4" />
            <input
              dir="rtl"
              type="text"
              placeholder="ابحث..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full ps-10 pe-32 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-right placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rayahen-orange/30"
            />
            <ColorLearnButton />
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
                      ? 'bg-rayahen-orange text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {filter}
                  {filter === '❤️ المفضلة' && favoritesCount > 0 && (
                    <span className="ms-1 bg-red-500 text-white text-[10px] rounded-full px-1.5 py-0.5">{favoritesCount}</span>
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
          onBrowseAll={() => setSelectedFilter("الكل")}
          accent="orange"
        />

        {/* Statistics */}
        <Card className="bg-gradient-to-r from-rayahen-light-orange to-rayahen-light-blue">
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

export default AgeGroup3to5;