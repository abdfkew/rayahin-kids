import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AlertTriangle, ArrowRight, ChevronLeft, ChevronRight, ListVideo, Loader2, PlayCircle } from 'lucide-react';
import { PlaylistGrid } from '@/components/PlaylistGrid';
import { parseYouTubeLink, getSafeBackPath } from '@/lib/youtube';
import { videoThumbnail, type PlaylistErrorCode } from '@/lib/playlist';
import { loadPlaylist, readCachedPlaylist } from '@/lib/playlistLoader';

const ERROR_TEXT: Record<PlaylistErrorCode, string> = {
  invalid_id: 'رابط قائمة التشغيل غير صالح.',
  not_found: 'قائمة التشغيل غير موجودة أو تم حذفها من يوتيوب.',
  private: 'قائمة التشغيل خاصة ولا يمكن عرض محتواها.',
  empty: 'لا توجد مقاطع متاحة في قائمة التشغيل حالياً.',
  network: 'تعذّر الاتصال بيوتيوب. تحقّق من الإنترنت ثم أعد المحاولة.',
  unknown: 'حدث خطأ غير متوقع أثناء جلب قائمة التشغيل.',
};

const ACCENTS = {
  orange: {
    text: 'text-orange-800',
    bg: 'bg-rayahen-light-orange',
    solid: 'bg-orange-800',
    ring: 'ring-rayahen-orange',
    border: 'border-rayahen-orange/30',
    blobA: 'bg-rayahen-orange/30',
    blobB: 'bg-rayahen-yellow/30',
    glow: 'shadow-[0_20px_60px_-20px_hsl(var(--rayahen-orange)/0.55)]',
  },
  green: {
    text: 'text-emerald-800',
    bg: 'bg-rayahen-light-green',
    solid: 'bg-emerald-800',
    ring: 'ring-rayahen-green',
    border: 'border-rayahen-green/30',
    blobA: 'bg-rayahen-green/30',
    blobB: 'bg-rayahen-blue/25',
    glow: 'shadow-[0_20px_60px_-20px_hsl(var(--rayahen-green)/0.55)]',
  },
  blue: {
    text: 'text-blue-800',
    bg: 'bg-rayahen-light-blue',
    solid: 'bg-blue-800',
    ring: 'ring-rayahen-blue',
    border: 'border-rayahen-blue/30',
    blobA: 'bg-rayahen-blue/30',
    blobB: 'bg-rayahen-purple/25',
    glow: 'shadow-[0_20px_60px_-20px_hsl(var(--rayahen-blue)/0.55)]',
  },
} as const;

const EMBED_PARAMS = 'rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&color=white';

const WatchPage = () => {
  const [params] = useSearchParams();
  const rawUrl = params.get('url') ?? '';
  return <WatchViewer key={rawUrl} rawUrl={rawUrl} params={params} />;
};

const WatchViewer = ({ rawUrl, params }: { rawUrl: string; params: URLSearchParams }) => {
  const title = params.get('title') ?? 'مشاهدة العمل';
  const back = getSafeBackPath(params.get('back'));
  const accent = params.get('accent');
  const a = accent === 'green' || accent === 'blue' ? ACCENTS[accent] : ACCENTS.orange;

  const target = useMemo(() => parseYouTubeLink(rawUrl), [rawUrl]);

  const playlistId =
    target.kind === 'playlist'
      ? target.playlistId
      : target.kind === 'video'
        ? target.playlistId
        : undefined;

  const [playlist, setPlaylist] = useState(() => readCachedPlaylist(playlistId));
  const items = playlist?.items ?? [];
  const [loading, setLoading] = useState(Boolean(playlistId && !playlist));
  const [errorCode, setErrorCode] = useState<PlaylistErrorCode | null>(null);
  const [started, setStarted] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const initialId = target.kind === 'video' ? target.videoId : null;
  const currentId = selectedId ?? initialId ?? items[0]?.videoId ?? null;
  const [reloadKey, setReloadKey] = useState(0);
  const playerArea = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playlistId) return;
    const cached = reloadKey === 0 ? readCachedPlaylist(playlistId) : null;
    if (cached) {
      setPlaylist(cached);
      setLoading(false);
      return;
    }

    const request = new AbortController();
    setLoading(true);
    setErrorCode(null);

    async function updatePlaylist(id: string) {
      try {
        const result = await loadPlaylist(id, request.signal, reloadKey > 0);
        if (request.signal.aborted) return;
        if (result.items.length) {
          setPlaylist(result);
        } else {
          const code = result.errorCode ?? 'empty';
          if (code !== 'network' && code !== 'unknown') setPlaylist(null);
          setErrorCode(code);
        }
      } catch {
        if (!request.signal.aborted) setErrorCode('network');
      } finally {
        if (!request.signal.aborted) setLoading(false);
      }
    }
    void updatePlaylist(playlistId);
    return () => request.abort();
  }, [playlistId, reloadKey]);

  const selectVideo = useCallback((videoId: string) => {
    setSelectedId(videoId);
    setStarted(true);
    playerArea.current?.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    playerArea.current?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'instant' : 'smooth' });
  }, []);

  // Only the chosen video is embedded: passing `list=` lets YouTube hijack the queue.
  const embedSrc = currentId && started
    ? `https://www.youtube-nocookie.com/embed/${currentId}?${EMBED_PARAMS}&autoplay=1`
    : null;

  const currentIndex = items.findIndex((item) => item.videoId === currentId);
  const currentItem = items[currentIndex];
  const previousItem = items[currentIndex - 1];
  const nextItem = items[currentIndex + 1];
  const poster =
    currentItem?.thumbnailUrl ??
    (currentId ? videoThumbnail(currentId) : null);

  const unplayable = target.kind === 'channel' || target.kind === 'external' || target.kind === 'invalid';

  return (
    <main className={`relative min-h-screen overflow-hidden ${a.bg}`} dir="rtl">
      <Helmet>
        <title>{`${title} | رياحين`}</title>
        <meta name="description" content={`مشاهدة ${title} داخل موقع رياحين مباشرة دون مغادرة الموقع.`} />
        <meta name="robots" content="noindex, follow" />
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
              className="size-11 flex items-center justify-center shrink-0 rounded-2xl bg-white/80 border border-white/70 shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all"
              aria-label="رجوع"
            >
              <ArrowRight className="h-4 w-4 text-gray-600" />
            </Link>
            <div className="min-w-0 flex-1">
              <h1 className={`text-base md:text-xl font-extrabold truncate ${a.text}`}>{title}</h1>
              <div className="mt-1 flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-600 bg-white/80 border border-white/70 rounded-full px-2.5 py-1">
                  {playlistId ? (
                    <>
                      <ListVideo className="w-3 h-3" />
                      قائمة تشغيل {items.length ? `• ${items.length} مقطع` : ''}
                    </>
                  ) : (
                    <>
                      <PlayCircle className="w-3 h-3" />
                      مشاهدة داخل الموقع
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>
        </header>

        {unplayable ? (
          <div className="rounded-[2rem_2rem_3rem_2rem] border border-white/60 bg-white/60 backdrop-blur-xl p-10 text-center shadow-lg">
            <AlertTriangle className={`w-10 h-10 mx-auto mb-4 ${a.text}`} strokeWidth={1.6} />
            <p className="text-gray-700 text-sm leading-relaxed max-w-md mx-auto">
              {target.kind === 'invalid'
                ? 'الرابط غير صالح أو غير آمن، ولا يمكن تشغيله داخل الموقع.'
                : target.kind === 'channel'
                  ? 'هذا الرابط يشير إلى قناة كاملة على يوتيوب وليس إلى مقطع أو قائمة تشغيل محددة، لذلك لا يمكن عرضه داخل الموقع بأمان. يرجى إبلاغنا لتحديث الرابط.'
                  : 'هذا الرابط ليس من يوتيوب ولا يمكن تشغيله داخل الموقع.'}
            </p>
            <Link
              to={back}
              className={`mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white text-sm font-bold shadow-lg hover:scale-[1.03] transition-transform ${a.solid}`}
            >
              <ArrowRight className="w-4 h-4" />
              العودة للأعمال
            </Link>
          </div>
        ) : (
          <>
            {/* Player */}
            {(currentId || loading) && <div
              ref={playerArea}
              tabIndex={-1}
              role="region"
              aria-label="مشغّل الفيديو"
              className={`relative scroll-m-4 rounded-[1.75rem] p-1.5 bg-white/50 border border-white/60 ${a.glow}`}
            >
              <div className="relative rounded-[1.4rem] overflow-hidden bg-black aspect-video">
                {embedSrc ? (
                  <iframe
                    key={currentId}
                    src={embedSrc}
                    title={title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    sandbox="allow-scripts allow-same-origin allow-presentation"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : currentId ? (
                  <button
                    type="button"
                    onClick={() => selectVideo(currentId)}
                    aria-label="تشغيل المقطع"
                    className="absolute inset-0 w-full h-full group focus-visible:outline-offset-[-4px]"
                  >
                    {poster && (
                      <img
                        src={poster}
                        alt=""
                        decoding="async"
                        onError={(event) => { event.currentTarget.hidden = true; }}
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
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/80 text-sm gap-2" role="status">
                    <Loader2 className="w-6 h-6 animate-spin" aria-hidden="true" />
                    جارٍ التحميل…
                  </div>
                )}
              </div>
            </div>}

            {currentIndex >= 0 && items.length > 1 && (
              <nav aria-label="التنقل بين المقاطع" className="mt-3 flex justify-between gap-2">
                <button
                  type="button"
                  disabled={!previousItem}
                  onClick={() => previousItem && selectVideo(previousItem.videoId)}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-white/80 bg-white/80 px-3 text-sm font-bold hover:bg-white disabled:opacity-50 ${a.text}`}
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                  المقطع السابق
                </button>
                <button
                  type="button"
                  disabled={!nextItem}
                  onClick={() => nextItem && selectVideo(nextItem.videoId)}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-white/80 bg-white/80 px-3 text-sm font-bold hover:bg-white disabled:opacity-50 ${a.text}`}
                >
                  المقطع التالي
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
              </nav>
            )}

            {playlistId && (
              <section className="mt-7" aria-busy={loading}>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`inline-block w-1.5 h-5 rounded-full ${a.solid}`} />
                  <h2 className="text-sm md:text-base font-extrabold text-gray-700">
                    مقاطع قائمة التشغيل
                  </h2>
                </div>

                {playlist?.incomplete && !errorCode && (
                  <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-right" role="status">
                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
                    <p className="flex-1 min-w-48 text-sm leading-relaxed text-amber-900">
                      تم عرض {items.length} مقطعاً
                      {playlist.expectedCount ? ` من أصل ${playlist.expectedCount} في يوتيوب` : ''}. القائمة
                      غير مكتملة مؤقتاً.
                    </p>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => setReloadKey((key) => key + 1)}
                      className="ms-auto min-h-10 shrink-0 rounded-lg underline text-sm font-bold text-amber-900"
                    >
                      {loading ? 'جارٍ التحديث…' : 'إعادة المحاولة'}
                    </button>
                  </div>
                )}

                {loading && items.length === 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="rounded-2xl overflow-hidden bg-white/60 border border-white/60 motion-safe:animate-pulse"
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

                {!loading && errorCode && (
                  <div className="rounded-[1.75rem] border border-white/60 bg-white/60 backdrop-blur-xl p-7 text-center shadow-sm" role="alert">
                    <AlertTriangle className={`w-8 h-8 mx-auto mb-3 ${a.text}`} strokeWidth={1.6} />
                    <p className="text-sm text-gray-700 mb-4">{ERROR_TEXT[errorCode]}</p>
                    {(errorCode === 'network' || errorCode === 'unknown' || errorCode === 'empty') && (
                      <button
                        type="button"
                        onClick={() => setReloadKey((k) => k + 1)}
                        className={`min-h-11 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white text-sm font-bold shadow-md hover:scale-[1.03] transition-transform ${a.solid}`}
                      >
                        إعادة المحاولة
                      </button>
                    )}
                  </div>
                )}

                {items.length > 0 && (
                  <PlaylistGrid items={items} currentId={currentId} colors={a} onSelect={selectVideo} />
                )}
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default WatchPage;
