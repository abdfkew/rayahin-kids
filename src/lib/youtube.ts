import { getAgeGroupPath } from './site';

/**
 * Single source of truth for YouTube link handling.
 * Every watchable link (video or playlist, in any URL shape) must resolve to
 * the in-site /watch player. Channels resolve to their uploads playlist when
 * the canonical channel id is present; otherwise they are flagged so the UI can
 * show a clear Arabic message instead of silently dumping the parent on YouTube.
 */

export type YouTubeTarget =
  | { kind: 'playlist'; playlistId: string }
  | { kind: 'video'; videoId: string; playlistId?: string }
  /** Channel we could not turn into a playlist (handle / custom URL). */
  | { kind: 'channel'; url: string }
  /** Non-YouTube but valid http(s) link. */
  | { kind: 'external'; url: string }
  /** Empty, malformed, or unsafe protocol. */
  | { kind: 'invalid' };

const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
export const PLAYLIST_ID_RE = /^(?:PL|UU|OL|FL|RD|LL)[A-Za-z0-9_-]{10,}$/;
const CHANNEL_ID_RE = /^UC[A-Za-z0-9_-]{20,}$/;

const cleanId = (v: string | null | undefined) => (v ?? '').trim();
export const isYouTubeVideoId = (value: unknown): value is string =>
  typeof value === 'string' && VIDEO_ID_RE.test(value);

/** Only http(s) links are safe to render as an href. Blocks javascript:/data:/vbscript:. */
export const getSafeExternalUrl = (raw: string): string | null => {
  if (!raw) return null;
  try {
    const url = new URL(raw.trim());
    if (url.username || url.password) return null;
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
};

export const parseYouTubeLink = (raw: string): YouTubeTarget => {
  if (!raw || typeof raw !== 'string') return { kind: 'invalid' };

  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return { kind: 'invalid' };
  }
  if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.username || url.password) {
    return { kind: 'invalid' };
  }

  const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '').toLowerCase();
  const isYouTube =
    host === 'youtube.com' ||
    host === 'youtu.be' ||
    host === 'youtube-nocookie.com' ||
    host === 'music.youtube.com';
  if (!isYouTube) return { kind: 'external', url: url.toString() };

  const list = cleanId(url.searchParams.get('list'));
  const v = cleanId(url.searchParams.get('v'));
  const path = url.pathname;
  const segments = path.split('/').filter(Boolean);

  const playlistId = PLAYLIST_ID_RE.test(list) ? list : undefined;

  // youtu.be/<id>
  if (host === 'youtu.be') {
    const id = cleanId(segments[0]);
    if (isYouTubeVideoId(id)) return { kind: 'video', videoId: id, playlistId };
  }

  // /shorts/<id>, /embed/<id>, /live/<id>, /v/<id>
  if (['shorts', 'embed', 'live', 'v'].includes(segments[0] ?? '')) {
    const id = cleanId(segments[1]);
    if (isYouTubeVideoId(id)) return { kind: 'video', videoId: id, playlistId };
  }

  // /watch?v=...  (optionally with &list=)
  if (isYouTubeVideoId(v)) return { kind: 'video', videoId: v, playlistId };

  // /playlist?list=... or any URL carrying a valid list
  if (playlistId) return { kind: 'playlist', playlistId };

  // /channel/UC... → uploads playlist (UU + rest of the channel id)
  if (segments[0] === 'channel') {
    const channelId = cleanId(segments[1]);
    if (CHANNEL_ID_RE.test(channelId)) {
      return { kind: 'playlist', playlistId: `UU${channelId.slice(2)}` };
    }
  }

  // /@handle, /c/name, /user/name, /playlists pages … cannot be resolved client-side
  return { kind: 'channel', url: url.toString() };
};

/** A link that should open inside the site's own player. */
export const isInternallyPlayable = (raw: string) => {
  const kind = parseYouTubeLink(raw).kind;
  return kind === 'video' || kind === 'playlist';
};

/** A viewer can return to the homepage or an age catalog, including its filters. */
export const getSafeBackPath = (raw: string | null | undefined) => {
  if (!raw) return '/';
  const path = raw.split(/[?#]/, 1)[0];
  const allowed = path === '/' ? path : getAgeGroupPath(path);
  return allowed ? `${allowed}${raw.slice(path.length)}` : '/';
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
