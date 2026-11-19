import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import * as Dialog from '@radix-ui/react-dialog';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { getSafeBackPath } from '@/lib/youtube';
import { buildViewUrl, isEmbeddableSite } from '@/lib/inSiteView';
import { surahWorks } from '@/data/surahData';
import { getMemorizedSurahs, recordSurahVisit, setSurahMemorized } from '@/lib/quranProgress';
import { normalizeArabicSearch } from '@/lib/catalog';

const ACCENT = {
  orange: { text: 'text-orange-800', solid: 'bg-orange-800', soft: 'bg-rayahen-light-orange' },
  green: { text: 'text-emerald-800', solid: 'bg-emerald-800', soft: 'bg-rayahen-light-green' },
  blue: { text: 'text-blue-800', solid: 'bg-blue-800', soft: 'bg-rayahen-light-blue' },
} as const;

/** Surahs that open inside the site, in the catalog's order. */
const SURAH_LIST = surahWorks.filter((s) => isEmbeddableSite(s.link));

const normalize = (text: string) => normalizeArabicSearch(text).replace(/^سوره\s*/, '');

const SiteViewPage = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const url = params.get('url') ?? '';
  const back = getSafeBackPath(params.get('back'));
  const accentParam = params.get('accent');
  const accentKey = accentParam === 'orange' || accentParam === 'blue' ? accentParam : 'green';
  const accent = ACCENT[accentKey];
  const allowed = isEmbeddableSite(url);

  const [listOpen, setListOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [visited, setVisited] = useState<Set<string>>(() => getMemorizedSurahs());
  const searchRef = useRef<HTMLInputElement>(null);

  const index = SURAH_LIST.findIndex((s) => s.link === url);
  const title = SURAH_LIST[index]?.name ?? params.get('title') ?? 'القرآن الكريم';
  const prev = index > 0 ? SURAH_LIST[index - 1] : null;
  const next = index >= 0 && index < SURAH_LIST.length - 1 ? SURAH_LIST[index + 1] : null;

  useEffect(() => {
    if (allowed && index >= 0) {
      recordSurahVisit({ name: SURAH_LIST[index].name, link: url });
    }
  }, [url, allowed, index]);

  const goTo = (s: { name: string; link: string }) => {
    setListOpen(false);
    navigate(
      buildViewUrl({ link: s.link, title: s.name, accent: accentKey, back }),
      { replace: true },
    );
  };

  const filtered = useMemo(() => {
    const q = normalize(query);
    return q ? SURAH_LIST.filter((s) => normalize(s.name).includes(q)) : SURAH_LIST;
  }, [query]);

  const isSurah = index >= 0;

  return (
    <Dialog.Root open={listOpen} onOpenChange={(open) => {
      if (open) setQuery('');
      setListOpen(open);
    }}>
      <div dir="rtl" className="h-[100dvh] flex flex-col bg-background">
        <Helmet>
          <title>{`${title} | رياحين`}</title>
          <meta name="robots" content="noindex" />
        </Helmet>

        <header className="shrink-0 flex items-center gap-2 px-2.5 py-2 bg-background/70 backdrop-blur-xl border-b border-border shadow-sm">
          <Link
            to={back}
            aria-label="رجوع"
            className="inline-flex items-center gap-1 min-h-11 shrink-0 px-2.5 py-2 rounded-[14px_6px_14px_6px] bg-card/80 border border-border text-sm font-medium text-foreground hover:bg-card transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            رجوع
          </Link>

          {isSurah ? (
            <>
              <button
                type="button"
                onClick={() => prev && goTo(prev)}
                disabled={!prev}
                aria-label={prev ? `السورة السابقة: ${prev.name}` : 'لا توجد سورة سابقة'}
                className="size-11 shrink-0 flex items-center justify-center rounded-full border border-border bg-card/80 text-foreground disabled:opacity-30 hover:bg-card transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <h1 className="flex-1 min-w-0" aria-label={title}>
                <Dialog.Trigger
                  className={`w-full min-h-11 inline-flex items-center justify-center gap-1 px-2 py-2 rounded-[6px_14px_6px_14px] ${accent.soft} font-bold text-sm ${accent.text}`}
                  aria-label="اختيار سورة"
                >
                  <span className="truncate">{title}</span>
                  <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Dialog.Trigger>
              </h1>
              <button
                type="button"
                onClick={() => next && goTo(next)}
                disabled={!next}
                aria-label={next ? `السورة التالية: ${next.name}` : 'لا توجد سورة تالية'}
                className="size-11 shrink-0 flex items-center justify-center rounded-full border border-border bg-card/80 text-foreground disabled:opacity-30 hover:bg-card transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setVisited(new Set(setSurahMemorized(url, !visited.has(url))))}
                aria-pressed={visited.has(url)}
                aria-label={visited.has(url) ? 'تم حفظ السورة، اضغط للإلغاء' : 'تحديد السورة كمحفوظة'}
                className={`min-h-11 shrink-0 inline-flex items-center gap-1 px-2.5 rounded-full border text-xs font-bold transition-colors ${
                  visited.has(url) ? `${accent.solid} border-transparent text-white` : 'border-border bg-card/80 text-foreground'
                }`}
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">{visited.has(url) ? 'تم الحفظ' : 'حفظتها'}</span>
              </button>
            </>
          ) : (
            <h1 className={`flex-1 truncate text-base font-bold ${accent.text}`}>{title}</h1>
          )}
        </header>

        <main className="relative flex-1 min-h-0">
          {allowed ? (
            <SurahFrame key={url} url={url} title={title} spinnerClass={accent.text} />
          ) : (
            <div className="h-full flex flex-col items-center justify-center gap-3 p-6 text-center" role="alert">
              <AlertTriangle className="w-10 h-10 text-destructive" />
              <p className="text-foreground font-medium">هذا الرابط غير متاح للعرض داخل الموقع.</p>
            </div>
          )}
        </main>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-20 bg-foreground/30 backdrop-blur-sm" />
        <Dialog.Content
          dir="rtl"
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            searchRef.current?.focus();
          }}
          className="fixed z-30 inset-x-2 top-[4.5rem] mx-auto max-h-[75dvh] max-w-2xl flex flex-col bg-background border border-border rounded-[24px_10px_24px_10px] shadow-xl focus:outline-none"
        >
          <Dialog.Title className="sr-only">اختيار سورة</Dialog.Title>
          <div className="flex items-center gap-2 p-3 border-b border-border">
            <div className="flex-1 min-w-0 flex items-center gap-2 rounded-full bg-card border border-border">
              <Search className="w-4 h-4 ms-3 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                ref={searchRef}
                type="search"
                aria-label="ابحث عن سورة"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن سورة…"
                className="flex-1 min-w-0 min-h-11 pe-3 rounded-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <Dialog.Close
              aria-label="إغلاق القائمة"
              className="size-11 flex items-center justify-center rounded-full hover:bg-card text-foreground"
            >
              <X className="w-4 h-4" />
            </Dialog.Close>
          </div>
          <ul className="overflow-y-auto p-2 grid grid-cols-2 gap-1.5">
            {filtered.map((s) => {
              const current = s.link === url;
              const seen = visited.has(s.link);
              return (
                <li key={s.link}>
                  <button
                    type="button"
                    onClick={() => goTo(s)}
                    aria-current={current ? 'true' : undefined}
                    className={`w-full min-h-11 flex items-center justify-between gap-1 px-3 py-2.5 rounded-xl text-sm text-right transition-colors ${
                      current
                        ? `${accent.solid} text-white font-bold`
                        : 'bg-card hover:bg-muted text-foreground'
                    }`}
                  >
                    <span className="truncate">{s.name}</span>
                    {seen && <Check aria-label="محفوظة" className={`w-3.5 h-3.5 shrink-0 ${current ? '' : accent.text}`} />}
                  </button>
                </li>
              );
            })}
            {filtered.length === 0 && (
              <li className="col-span-2 p-4 text-center text-sm text-muted-foreground">لا توجد سورة بهذا الاسم</li>
            )}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

const SurahFrame = ({ url, title }: { url: string; title: string; spinnerClass?: string }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 p-4 space-y-4 pointer-events-none bg-background" role="status" aria-label="جارٍ التحميل">
          <div className="h-10 rounded-xl bg-muted animate-pulse" />
          <div className="h-48 rounded-2xl bg-muted animate-pulse" />
          {[90, 75, 85, 60, 80].map((w) => (
            <div key={w} className="h-4 rounded-full bg-muted animate-pulse" style={{ width: `${w}%` }} />
          ))}
          <div className="h-32 rounded-2xl bg-muted animate-pulse" />
        </div>
      )}
      <iframe
        src={url}
        title={title}
        onLoad={() => setLoaded(true)}
        className="relative block w-full h-full border-0"
        sandbox="allow-scripts allow-same-origin allow-forms"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </>
  );
};

export default SiteViewPage;
