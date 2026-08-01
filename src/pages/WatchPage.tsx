import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ExternalLink, ListVideo, Loader2, PlayCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { parseYouTubeLink } from '@/lib/youtube';

interface PlaylistItem {
  videoId: string;
  title: string;
  thumbnail: string;
  duration: string | null;
  index: number;
}

const ACCENTS = {
  orange: {
    text: 'text-rayahen-orange',
    bg: 'bg-rayahen-light-orange',
    solid: 'bg-rayahen-orange',
    ring: 'ring-rayahen-orange',
    border: 'border-rayahen-orange/30',
  },
  green: {
    text: 'text-rayahen-green',
    bg: 'bg-rayahen-light-green',
    solid: 'bg-rayahen-green',
    ring: 'ring-rayahen-green',
    border: 'border-rayahen-green/30',
  },
  blue: {
    text: 'text-rayahen-blue',
    bg: 'bg-rayahen-light-blue',
    solid: 'bg-rayahen-blue',
    ring: 'ring-rayahen-blue',
    border: 'border-rayahen-blue/30',
  },
} as const;

type AccentKey = keyof typeof ACCENTS;

const WatchPage = () => {
  const [params] = useSearchParams();
  const rawUrl = params.get('url') ?? '';
  const title = params.get('title') ?? 'مشاهدة العمل';
  const back = params.get('back') ?? '/';
  const accentKey = (params.get('accent') as AccentKey) ?? 'orange';
  const a = ACCENTS[accentKey] ?? ACCENTS.orange;

  const target = useMemo(() => parseYouTubeLink(rawUrl), [rawUrl]);

  const [items, setItems] = useState<PlaylistItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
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
      .invoke('youtube-playlist', { body: { playlistId } })
      .then(({ data, error: fnError }) => {
        if (cancelled) return;
        if (fnError || !data || (data as any).error) {
          setError('تعذّر جلب مقاطع قائمة التشغيل');
          return;
        }
        const list = ((data as any).items ?? []) as PlaylistItem[];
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

  const embedSrc = currentId
    ? `https://www.youtube-nocookie.com/embed/${currentId}?rel=0&modestbranding=1&playsinline=1`
    : null;

  return (
    <div className={`min-h-screen ${a.bg}`} dir="rtl">
      <Helmet>
        <title>{`${title} | رياحين`}</title>
        <meta name="description" content={`مشاهدة ${title} داخل موقع رياحين مباشرة دون مغادرة الموقع.`} />
      </Helmet>

      <div className="max-w-5xl mx-auto px-4 py-4">
        <div className="flex items-center gap-3 mb-4">
          <Link
            to={back}
            className="p-2 rounded-full bg-white shadow-sm hover:shadow transition-shadow"
            aria-label="رجوع"
          >
            <ArrowLeft className="h-4 w-4 rotate-180 text-gray-600" />
          </Link>
          <div className="min-w-0">
            <h1 className={`text-lg font-bold truncate ${a.text}`}>{title}</h1>
            {playlistId && (
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <ListVideo className="w-3 h-3" />
                قائمة تشغيل {items.length ? `• ${items.length} مقطع` : ''}
              </p>
            )}
          </div>
        </div>

        {target.kind === 'external' ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
            <p className="text-gray-600 mb-4 text-sm">
              هذا العمل لا يمكن تشغيله داخل الموقع (رابط قناة أو موقع خارجي).
            </p>
            <a
              href={rawUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium ${a.solid}`}
            >
              <ExternalLink className="w-4 h-4" />
              فتح الرابط
            </a>
          </div>
        ) : (
          <>
            <div className="rounded-2xl overflow-hidden bg-black shadow-md aspect-video">
              {embedSrc ? (
                <iframe
                  key={currentId}
                  src={embedSrc}
                  title={title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/70 text-sm">
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'اختر مقطعاً للتشغيل'}
                </div>
              )}
            </div>

            {playlistId && (
              <section className="mt-6">
                <h2 className="text-sm font-bold text-gray-700 mb-3">مقاطع قائمة التشغيل</h2>

                {loading && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="bg-white rounded-xl overflow-hidden animate-pulse">
                        <div className="aspect-video bg-gray-200" />
                        <div className="p-2 space-y-2">
                          <div className="h-3 bg-gray-200 rounded" />
                          <div className="h-3 w-2/3 bg-gray-200 rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {!loading && error && (
                  <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
                    <p className="text-sm text-gray-600 mb-3">{error}</p>
                    <a
                      href={rawUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-sm font-medium ${a.text}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      فتح قائمة التشغيل في يوتيوب
                    </a>
                  </div>
                )}

                {!loading && !error && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {items.map((item) => {
                      const active = item.videoId === currentId;
                      return (
                        <button
                          key={item.videoId}
                          onClick={() => {
                            setCurrentId(item.videoId);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`group text-right bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all ${
                            active ? `ring-2 ${a.ring}` : ''
                          }`}
                        >
                          <div className="relative aspect-video bg-gray-100">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                              <PlayCircle className="w-9 h-9 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            {item.duration && (
                              <span className="absolute bottom-1 end-1 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded">
                                {item.duration}
                              </span>
                            )}
                            <span
                              className={`absolute top-1 start-1 text-[10px] text-white px-1.5 py-0.5 rounded ${a.solid}`}
                            >
                              {item.index}
                            </span>
                          </div>
                          <p className="p-2 text-xs font-medium text-gray-800 line-clamp-2 leading-relaxed">
                            {item.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            <div className="mt-6 text-center">
              <a
                href={rawUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700"
              >
                <ExternalLink className="w-3 h-3" />
                فتح في يوتيوب
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WatchPage;
