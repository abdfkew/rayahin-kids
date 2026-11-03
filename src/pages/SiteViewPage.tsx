import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AlertTriangle, ArrowRight, Loader2 } from 'lucide-react';
import { getSafeBackPath } from '@/lib/youtube';
import { isEmbeddableSite } from '@/lib/inSiteView';

const ACCENT_TEXT = {
  orange: 'text-rayahen-orange',
  green: 'text-rayahen-green',
  blue: 'text-rayahen-blue',
} as const;

const SiteViewPage = () => {
  const [params] = useSearchParams();
  const url = params.get('url') ?? '';
  const title = params.get('title') ?? 'القرآن الكريم';
  const back = getSafeBackPath(params.get('back'));
  const accentKey = (params.get('accent') ?? 'green') as keyof typeof ACCENT_TEXT;
  const accent = ACCENT_TEXT[accentKey] ?? ACCENT_TEXT.green;
  const allowed = isEmbeddableSite(url);
  const [loaded, setLoaded] = useState(false);

  return (
    <div dir="rtl" className="h-[100dvh] flex flex-col bg-background">
      <Helmet>
        <title>{`${title} | رياحين`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <header className="shrink-0 flex items-center gap-3 px-3 py-2.5 bg-background/70 backdrop-blur-xl border-b border-border shadow-sm">
        <Link
          to={back}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[14px_6px_14px_6px] bg-card/80 border border-border text-sm font-medium text-foreground hover:bg-card transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          رجوع
        </Link>
        <h1 className={`flex-1 truncate text-base font-bold ${accent}`}>{title}</h1>
      </header>

      <main className="relative flex-1 min-h-0">
        {allowed ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground pointer-events-none">
                <Loader2 className={`w-8 h-8 animate-spin ${accent}`} />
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
      </main>
    </div>
  );
};

export default SiteViewPage;
