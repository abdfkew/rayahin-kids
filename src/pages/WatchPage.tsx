import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, ExternalLink, ListVideo, Loader2, PlayCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { parseYouTubeLink, getSafeExternalUrl } from '@/lib/youtube';

interface PlaylistItem {
  videoId: string;
  title: string;
  thumbnail: string;
  duration: string | null;
  index: number;
}

interface PlaylistResponse {
  playlistId?: string;
  playlistTitle?: string | null;
  count?: number;
  items?: PlaylistItem[];
  error?: string;
}

const ACCENTS = {
  orange: {
    text: 'text-rayahen-orange',
    bg: 'bg-rayahen-light-orange',
    solid: 'bg-rayahen-orange',
    ring: 'ring-rayahen-orange',
    border: 'border-rayahen-orange/30',
    blobA: 'bg-rayahen-orange/30',
    blobB: 'bg-rayahen-yellow/30',
    glow: 'shadow-[0_20px_60px_-20px_hsl(var(--rayahen-orange)/0.55)]',
  },
  green: {
    text: 'text-rayahen-green',
    bg: 'bg-rayahen-light-green',
    solid: 'bg-rayahen-green',
    ring: 'ring-rayahen-green',
    border: 'border-rayahen-green/30',
    blobA: 'bg-rayahen-green/30',
    blobB: 'bg-rayahen-blue/25',
    glow: 'shadow-[0_20px_60px_-20px_hsl(var(--rayahen-green)/0.55)]',
  },
  blue: {
    text: 'text-rayahen-blue',
    bg: 'bg-rayahen-light-blue',
    solid: 'bg-rayahen-blue',
    ring: 'ring-rayahen-blue',
    border: 'border-rayahen-blue/30',
    blobA: 'bg-rayahen-blue/30',
    blobB: 'bg-rayahen-purple/25',
    glow: 'shadow-[0_20px_60px_-20px_hsl(var(--rayahen-blue)/0.55)]',
  },
} as const;

type AccentKey = keyof typeof ACCENTS;

const EMBED_PARAMS = 'rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&color=white';

const WatchPage = () => {
  const [params] = useSearchParams();
  const rawUrl = params.get('url') ?? '';
  const title = params.get('title') ?? 'مشاهدة العمل';
  const rawBack = params.get('back') ?? '/';
  const back =
    typeof rawBack === 'string' && rawBack.startsWith('/') && rawBack !== '/watch'
      ? rawBack
      : '/';
  const accentKey = (params.get('accent') as AccentKey) ?? 'orange';
  const a = ACCENTS[accentKey] ?? ACCENTS.orange;

  const target = useMemo(() => parseYouTubeLink(rawUrl), [rawUrl]);
  const safeUrl = useMemo(() => getSafeExternalUrl(rawUrl), [rawUrl]);


  const [items, setItems] = useState<PlaylistItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(
    target.kind === 'video' ? target.videoId : null,
  );

  const playlistId =
    target.kind === 'playlist'
      ? target.playlistId
      : target.kind === 'video'
        ? target.playlistId
        : undefined;

  useEffect(() => {
    if (!playlistId) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    supabase.functions
      .invoke<PlaylistResponse>('youtube-playlist', { body: { playlistId } })
      .then(({ data, error: fnError }) => {
        if (cancelled) return;
        if (fnError || !data || data.error) {
          setError('تعذّر جلب مقاطع قائمة التشغيل');
          return;
        }
        const list = data.items ?? [];
        setItems(list);
        if (!currentId && list.length) setCurrentId(list[0].videoId);
        if (!list.length) setError('لم يتم العثور على مقاطع في قائمة التشغيل');
      })
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playlistId]);

  // Play strictly the selected video. Passing `list=` makes YouTube take over
  // the queue and can play a different (or repeated) video than the chosen one.
  const embedSrc = currentId
    ? `https://www.youtube-nocookie.com/embed/${currentId}?${EMBED_PARAMS}${
        started ? '&autoplay=1' : ''
      }`
    : null;


  const currentItem = items.find((i) => i.videoId === currentId);
  const poster =
    currentItem?.thumbnail ??
    (currentId ? `https://i.ytimg.com/vi/${currentId}/hqdefault.jpg` : null);

  return (
    <div className={`relative min-h-screen overflow-hidden ${a.bg}`} dir="rtl">
      <Helmet>
        <title>{`${title} | رياحين`}</title>
        <meta name="description" content={`مشاهدة ${title} داخل موقع رياحين مباشرة دون مغادرة الموقع.`} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://rayahin-kids.lovable.app/watch" />
        <meta property="og:title" content={`${title} | رياحين`} />
        <meta property="og:description" content={`مشاهدة ${title} داخل موقع رياحين مباشرة دون مغادرة الموقع.`} />
        <meta property="og:url" content="https://rayahin-kids.lovable.app/watch" />
        <meta property="og:type" content="video.other" />
      </Helmet>


      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className={`absolute -top-24 -end-16 w-[26rem] h-[26rem] rounded-full blur-3xl opacity-70 ${a.blobA}`} />
        <div className={`absolute top-1/3 -start-24 w-[22rem] h-[22rem] rounded-full blur-3xl opacity-60 ${a.blobB}`} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(0_0%_100%/0.75),transparent_60%)]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 py-6">
        {/* Header */}
        <header className="mb-6 rounded-[1.75rem_1.75rem_2.5rem_1.75rem] border border-white/60 bg-white/55 backdrop-blur-xl shadow-[0_10px_40px_-18px_rgba(0,0,0,0.35)] px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Link
              to={back}
              className="shrink-0 p-2.5 rounded-2xl bg-white/80 border border-white/70 shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all"
              aria-label="رجوع"
            >
              <ArrowRight className="h-4 w-4 text-gray-600" />
            </Link>
            <div className="min-w-0 flex-1">
              <h1 className={`text-base md:text-xl font-extrabold truncate ${a.text}`}>{title}</h1>
              <div className="mt-1 flex items-center gap-2 flex-wrap">
                {playlistId ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-600 bg-white/80 border border-white/70 rounded-full px-2.5 py-1">
                    <ListVideo className="w-3 h-3" />
                    قائمة تشغيل {items.length ? `• ${items.length} مقطع` : ''}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-600 bg-white/80 border border-white/70 rounded-full px-2.5 py-1">
                    <PlayCircle className="w-3 h-3" />
                    مشاهدة داخل الموقع
                  </span>
                )}
              </div>
            </div>
          </div>
        </header>

        {target.kind === 'external' ? (
          <div className="rounded-[2rem_2rem_3rem_2rem] border border-white/60 bg-white/60 backdrop-blur-xl p-10 text-center shadow-lg">
            <p className="text-gray-600 mb-5 text-sm">
              {safeUrl
                ? 'هذا العمل لا يمكن تشغيله داخل الموقع (رابط قناة أو موقع خارجي).'
                : 'الرابط غير صالح أو غير آمن.'}
            </p>
            {safeUrl && (
              <a
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white text-sm font-bold shadow-lg hover:scale-[1.03] transition-transform ${a.solid}`}
              >
                <ExternalLink className="w-4 h-4" />
                فتح الرابط
              </a>
            )}

          </div>
        ) : (
          <>
            {/* Player */}
            <div
              className={`relative rounded-[1.75rem] p-1.5 bg-white/50 backdrop-blur-xl border border-white/60 ${a.glow}`}
            >
              <div className="relative rounded-[1.4rem] overflow-hidden bg-black aspect-video">
                {embedSrc ? (
                  <iframe
                    key={`${currentId}-${started}`}
                    src={embedSrc}
                    title={title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/70 text-sm gap-2">
                    {loading ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        جارٍ التحميل…
                      </>
                    ) : (
                      'اختر مقطعاً للتشغيل'
                    )}
                  </div>
                )}

                {/* Clean facade: hides YouTube title/channel overlay until playback starts */}
                {embedSrc && !started && (
                  <button
                    type="button"
                    onClick={() => setStarted(true)}
                    aria-label="تشغيل المقطع"
                    className="absolute inset-0 w-full h-full group"
                  >
                    {poster && (
                      <img
                        src={poster}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                    <span className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <PlayCircle
                        className="w-16 h-16 text-white drop-shadow-xl group-hover:scale-110 transition-transform"
                        strokeWidth={1.5}
                      />
                    </span>
                  </button>
                )}
              </div>
            </div>


            {playlistId && (
              <section className="mt-7">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`inline-block w-1.5 h-5 rounded-full ${a.solid}`} />
                  <h2 className="text-sm md:text-base font-extrabold text-gray-700">
                    مقاطع قائمة التشغيل
                  </h2>
                </div>

                {loading && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="rounded-2xl overflow-hidden bg-white/60 border border-white/60 backdrop-blur-md animate-pulse"
                      >
                        <div className="aspect-video bg-gray-200/70" />
                        <div className="p-3 space-y-2">
                          <div className="h-3 bg-gray-200/80 rounded-full" />
                          <div className="h-3 w-2/3 bg-gray-200/80 rounded-full" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {!loading && error && (
                  <div className="rounded-[1.75rem] border border-white/60 bg-white/60 backdrop-blur-xl p-7 text-center shadow-sm">
                    <p className="text-sm text-gray-600 mb-3">{error}</p>
                    {safeUrl && (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 text-sm font-bold ${a.text}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        فتح قائمة التشغيل في يوتيوب
                      </a>
                    )}

                  </div>
                )}

                {!loading && !error && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {items.map((item) => {
                      const active = item.videoId === currentId;
                      return (
                        <button
                          key={item.videoId}
                          onClick={() => {
                            setCurrentId(item.videoId);
                            setStarted(true);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`group text-right rounded-2xl overflow-hidden border backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                            active
                              ? `ring-2 ${a.ring} ${a.border} bg-white/85 shadow-lg`
                              : 'border-white/60 bg-white/65 shadow-sm'
                          }`}
                        >
                          <div className="relative aspect-video bg-gray-100 overflow-hidden">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                              <PlayCircle
                                className="w-11 h-11 text-white drop-shadow-lg opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                strokeWidth={1.6}
                              />
                            </div>
                            {item.duration && (
                              <span className="absolute bottom-1.5 end-1.5 bg-black/75 backdrop-blur-sm text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-md">
                                {item.duration}
                              </span>
                            )}
                            <span
                              className={`absolute top-1.5 start-1.5 text-[10px] font-bold text-white px-2 py-0.5 rounded-lg shadow-sm ${a.solid}`}
                            >
                              {item.index}
                            </span>
                            {active && (
                              <span className="absolute top-1.5 end-1.5 text-[10px] font-bold text-gray-800 bg-white/90 px-2 py-0.5 rounded-lg shadow-sm">
                                يُعرض الآن
                              </span>
                            )}
                          </div>
                          <p className="p-2.5 text-xs font-semibold text-gray-800 line-clamp-2 leading-relaxed min-h-[3.25rem]">
                            {item.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

          </>
        )}
      </div>
    </div>
  );
};

export default WatchPage;
