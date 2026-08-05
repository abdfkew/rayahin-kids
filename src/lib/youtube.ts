export type YouTubeTarget =
  | { kind: 'playlist'; playlistId: string }
  | { kind: 'video'; videoId: string; playlistId?: string }
  | { kind: 'external' };

export const parseYouTubeLink = (raw: string): YouTubeTarget => {
  if (!raw) return { kind: 'external' };
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return { kind: 'external' };
  }

  const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '');
  const isYouTube =
    host === 'youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com';
  if (!isYouTube) return { kind: 'external' };

  const list = url.searchParams.get('list');
  const v = url.searchParams.get('v');
  const path = url.pathname;

  if (host === 'youtu.be') {
    const id = path.slice(1);
    if (id) return { kind: 'video', videoId: id, playlistId: list ?? undefined };
  }

  if (path.startsWith('/shorts/') || path.startsWith('/embed/') || path.startsWith('/live/')) {
    const id = path.split('/')[2];
    if (id) return { kind: 'video', videoId: id, playlistId: list ?? undefined };
  }

  if (v) return { kind: 'video', videoId: v, playlistId: list ?? undefined };
  if (list) return { kind: 'playlist', playlistId: list };

  // channels, handles, /playlists pages → keep on YouTube
  return { kind: 'external' };
};

export const isInternallyPlayable = (raw: string) => parseYouTubeLink(raw).kind !== 'external';

/** Only http(s) links are safe to render as an href. Blocks javascript:/data:/vbscript:. */
export const getSafeExternalUrl = (raw: string): string | null => {
  if (!raw) return null;
  try {
    const url = new URL(raw.trim());
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
};


export const buildWatchUrl = (opts: {
  link: string;
  title: string;
  accent?: string;
  back?: string;
}) => {
  const p = new URLSearchParams({ url: opts.link, title: opts.title });
  if (opts.accent) p.set('accent', opts.accent);
  if (opts.back) p.set('back', opts.back);
  return `/watch?${p.toString()}`;
};
