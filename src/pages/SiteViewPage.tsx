import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Search,
  X,
} from 'lucide-react';
import { getSafeBackPath } from '@/lib/youtube';
import { buildViewUrl, isEmbeddableSite } from '@/lib/inSiteView';
import { surahWorks } from '@/data/surahData';
import { getVisitedSurahs, recordSurahVisit } from '@/lib/quranProgress';

const ACCENT = {
  orange: { text: 'text-rayahen-orange', solid: 'bg-rayahen-orange', soft: 'bg-rayahen-light-orange' },
  green: { text: 'text-rayahen-green', solid: 'bg-rayahen-green', soft: 'bg-rayahen-light-green' },
  blue: { text: 'text-rayahen-blue', solid: 'bg-rayahen-blue', soft: 'bg-rayahen-light-blue' },
} as const;
type AccentKey = keyof typeof ACCENT;

/** Surahs that open inside the site, in the catalog's order. */
const SURAH_LIST = surahWorks.filter((s) => isEmbeddableSite(s.link));

const normalize = (s: string) =>
  s
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/^سورة\s*/, '')
    .trim();

const SiteViewPage = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const url = params.get('url') ?? '';
  const title = params.get('title') ?? 'القرآن الكريم';
  const backRaw = params.get('back');
  const back = getSafeBackPath(backRaw);
  const accentParam = params.get('accent');
  const accentKey: AccentKey = accentParam && accentParam in ACCENT ? (accentParam as AccentKey) : 'green';
  const accent = ACCENT[accentKey];
  const allowed = isEmbeddableSite(url);

  const [loaded, setLoaded] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [visited, setVisited] = useState<Set<string>>(() => getVisitedSurahs());
  const searchRef = useRef<HTMLInputElement>(null);

  const index = SURAH_LIST.findIndex((s) => s.link === url);
  const prev = index > 0 ? SURAH_LIST[index - 1] : null;
  const next = index >= 0 && index < SURAH_LIST.length - 1 ? SURAH_LIST[index + 1] : null;

  useEffect(() => {
    setLoaded(false);
    if (allowed && index >= 0) {
      recordSurahVisit({ name: SURAH_LIST[index].name, link: url });
      setVisited(getVisitedSurahs());
    }
  }, [url, allowed, index]);

  useEffect(() => {
    if (listOpen) {
      setQuery('');
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [listOpen]);

  const goTo = (s: { name: string; link: string }) => {
    setListOpen(false);
    navigate(
      buildViewUrl({ link: s.link, title: s.name, accent: accentKey, back: backRaw ?? undefined }),
      { replace: true },
    );
  };

  const filtered = useMemo(() => {
    const q = normalize(query);
    return q ? SURAH_LIST.filter((s) => normalize(s.name).includes(q)) : SURAH_LIST;
  }, [query]);

  const isSurah = index >= 0;

  return (
    <div dir="rtl" className="h-[100dvh] flex flex-col bg-background">
      <Helmet>
        <title>{`${title} | رياحين`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <header className="shrink-0 flex items-center gap-2 px-2.5 py-2 bg-background/70 backdrop-blur-xl border-b border-border shadow-sm">
        <Link
          to={back}
          aria-label="رجوع"
          className="inline-flex items-center gap-1 px-2.5 py-2 rounded-[14px_6px_14px_6px] bg-card/80 border border-border text-sm font-medium text-foreground hover:bg-card transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          رجوع
        </Link>

        {isSurah ? (
          <>
            <button
              onClick={() => prev && goTo(prev)}
              disabled={!prev}
              aria-label={prev ? `السورة السابقة: ${prev.name}` : 'لا توجد سورة سابقة'}
              className="p-2 rounded-full border border-border bg-card/80 text-foreground disabled:opacity-30 hover:bg-card transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setListOpen(true)}
              className={`flex-1 min-w-0 inline-flex items-center justify-center gap-1 px-2 py-2 rounded-[6px_14px_6px_14px] ${accent.soft} font-bold text-sm ${accent.text}`}
              aria-label="اختيار سورة"
            >
              <span className="truncate">{title}</span>
              <ChevronDown className="w-4 h-4 shrink-0" />
            </button>
            <button
              onClick={() => next && goTo(next)}
              disabled={!next}
              aria-label={next ? `السورة التالية: ${next.name}` : 'لا توجد سورة تالية'}
              className="p-2 rounded-full border border-border bg-card/80 text-foreground disabled:opacity-30 hover:bg-card transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </>
        ) : (
          <h1 className={`flex-1 truncate text-base font-bold ${accent.text}`}>{title}</h1>
        )}
      </header>

      <main className="relative flex-1 min-h-0">
        {allowed ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground pointer-events-none">
                <Loader2 className={`w-8 h-8 animate-spin ${accent.text}`} />
                <span className="text-sm">جارٍ تحميل السورة…</span>
              </div>
            )}
            <iframe
              key={url}
              src={url}
              title={title}
              onLoad={() => setLoaded(true)}
              className={`w-full h-full border-0 transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              sandbox="allow-scripts allow-same-origin allow-forms"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center gap-3 p-6 text-center">
            <AlertTriangle className="w-10 h-10 text-destructive" />
            <p className="text-foreground font-medium">هذا الرابط غير متاح للعرض داخل الموقع.</p>
          </div>
        )}

        {listOpen && (
          <div className="absolute inset-0 z-20 flex flex-col">
            <button
              aria-label="إغلاق"
              onClick={() => setListOpen(false)}
              className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
            />
            <div className="relative m-2 mt-2 max-h-[85%] flex flex-col bg-background/90 backdrop-blur-xl border border-border rounded-[24px_10px_24px_10px] shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center gap-2 p-3 border-b border-border">
                <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-full bg-card border border-border">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input
                    ref={searchRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="ابحث عن سورة…"
                    className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <button
                  onClick={() => setListOpen(false)}
                  aria-label="إغلاق القائمة"
                  className="p-2 rounded-full hover:bg-card text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ul className="overflow-y-auto p-2 grid grid-cols-2 gap-1.5">
                {filtered.map((s) => {
                  const current = s.link === url;
                  const seen = visited.has(s.link);
                  return (
                    <li key={s.link}>
                      <button
                        onClick={() => goTo(s)}
                        className={`w-full flex items-center justify-between gap-1 px-3 py-2.5 rounded-xl text-sm text-right transition-colors ${
                          current
                            ? `${accent.solid} text-primary-foreground font-bold`
                            : 'bg-card hover:bg-muted text-foreground'
                        }`}
                      >
                        <span className="truncate">{s.name}</span>
                        {seen && !current && <Check className={`w-3.5 h-3.5 shrink-0 ${accent.text}`} />}
                      </button>
                    </li>
                  );
                })}
                {filtered.length === 0 && (
                  <li className="col-span-2 p-4 text-center text-sm text-muted-foreground">لا توجد سورة بهذا الاسم</li>
                )}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default SiteViewPage;
