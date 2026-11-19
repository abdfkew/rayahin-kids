import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { AlertTriangle, ArrowRight, ListVideo, Loader2, PlayCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { parseYouTubeLink, getSafeBackPath } from '@/lib/youtube';
import { decodePlaylist, readPlaylistError, videoThumbnail, type PlaylistErrorCode, type PlaylistItem } from '@/lib/playlist';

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

const formatDuration = (seconds: number | null) => {
  if (!seconds || seconds <= 0) return null;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
};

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

  const [items, setItems] = useState<PlaylistItem[]>([]);
  const [loading, setLoading] = useState(Boolean(playlistId));
  const [errorCode, setErrorCode] = useState<PlaylistErrorCode | null>(null);
  const [incomplete, setIncomplete] = useState<{ got: number; expected: number | null } | null>(null);
  const [started, setStarted] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const initialId = target.kind === 'video' ? target.videoId : null;
  const currentId = selectedId ?? initialId ?? items[0]?.videoId ?? null;
  const [reloadKey, setReloadKey] = useState(0);
  const playerArea = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playlistId) return;
    const request = new AbortController();
    setLoading(true);
    setErrorCode(null);

    async function loadPlaylist() {
      try {
        const { data, error } = await supabase.functions.invoke<unknown>('youtube-playlist', {
          body: { playlistId },
          signal: request.signal,
          timeout: 120_000,
        });
        if (request.signal.aborted) return;
        if (error || !data) {
          const body: unknown = error instanceof FunctionsHttpError && error.context instanceof Response
            ? await error.context.json().catch(() => null)
            : null;
          if (request.signal.aborted) return;
          const code = readPlaylistError(body) ?? 'network';
          if (code !== 'network' && code !== 'unknown') {
            setItems([]);
            setIncomplete(null);
          }
          setErrorCode(code);
          return;
        }
        const decoded = decodePlaylist(data);
        setItems(decoded.items);
        setIncomplete(decoded.incomplete && decoded.items.length > 0
          ? { got: decoded.items.length, expected: decoded.expectedCount }
          : null);

        if (!decoded.items.length) {
          setErrorCode(decoded.errorCode ?? 'empty');
          return;
        }
      } catch {
        if (!request.signal.aborted) setErrorCode('network');
      } finally {
        if (!request.signal.aborted) setLoading(false);
      }
    }
    void loadPlaylist();
    return () => request.abort();
  }, [playlistId, reloadKey]);

  useEffect(() => {
    if (started) playerArea.current?.focus({ preventScroll: true });
  }, [started, currentId]);

  const selectVideo = (videoId: string) => {
    if (started && videoId === currentId) {
      playerArea.current?.focus({ preventScroll: true });
    }
    setSelectedId(videoId);
    setStarted(true);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  };

  // Only the chosen video is embedded: passing `list=` lets YouTube hijack the queue.
  const embedSrc = currentId && started
    ? `https://www.youtube-nocookie.com/embed/${currentId}?${EMBED_PARAMS}&autoplay=1`
    : null;

  const currentItem = items.find((i) => i.videoId === currentId);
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
              className={`relative rounded-[1.75rem] p-1.5 bg-white/50 backdrop-blur-xl border border-white/60 ${a.glow}`}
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

            {playlistId && (
              <section className="mt-7" aria-busy={loading}>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`inline-block w-1.5 h-5 rounded-full ${a.solid}`} />
                  <h2 className="text-sm md:text-base font-extrabold text-gray-700">
                    مقاطع قائمة التشغيل
                  </h2>
                </div>

                {incomplete && !errorCode && (
                  <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-right" role="status">
                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
                    <p className="flex-1 min-w-48 text-sm leading-relaxed text-amber-900">
                      تم عرض {incomplete.got} مقطعاً
                      {incomplete.expected ? ` من أصل ${incomplete.expected} في يوتيوب` : ''}. القائمة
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
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {items.map((item) => {
                      const active = item.videoId === currentId;
                      const duration = formatDuration(item.durationSeconds);
                      return (
                        <button
                          key={item.videoId}
                          type="button"
                          onClick={() => selectVideo(item.videoId)}
                          aria-pressed={active}
                          className={`group text-right rounded-2xl overflow-hidden border backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                            active
                              ? `ring-2 ${a.ring} ${a.border} bg-white/85 shadow-lg`
                              : 'border-white/60 bg-white/65 shadow-sm'
                          }`}
                        >
                          <div className="relative aspect-video bg-gray-100 overflow-hidden">
                            <img
                              src={item.thumbnailUrl}
                              alt=""
                              loading="lazy"
                              onError={(event) => { event.currentTarget.hidden = true; }}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                              <PlayCircle
                                className="w-11 h-11 text-white drop-shadow-lg opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                strokeWidth={1.6}
                              />
                            </div>
                            {duration && (
                              <span className="absolute bottom-1.5 end-1.5 bg-black/75 backdrop-blur-sm text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-md">
                                {duration}
                              </span>
                            )}
                            <span
                              className={`absolute top-1.5 start-1.5 text-[10px] font-bold text-white px-2 py-0.5 rounded-lg shadow-sm ${a.solid}`}
                            >
                              {item.position}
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
    </main>
  );
};

export default WatchPage;
