import { isYouTubeVideoId } from './youtube';

const ERROR_CODES = ['invalid_id', 'not_found', 'private', 'empty', 'network', 'unknown'] as const;
export type PlaylistErrorCode = (typeof ERROR_CODES)[number];

export interface PlaylistItem {
  videoId: string;
  title: string;
  durationSeconds: number | null;
  thumbnailUrl: string;
  position: number;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function readPlaylistError(value: unknown): PlaylistErrorCode | null {
  if (!isObject(value)) return null;
  return ERROR_CODES.find((code) => value.errorCode === code) ?? null;
}

export const videoThumbnail = (videoId: string) => `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

function readThumbnail(value: unknown, videoId: string): string {
  if (typeof value === 'string') {
    try {
      const url = new URL(value);
      if (url.origin === 'https://i.ytimg.com' && !url.username && !url.password) return url.href;
    } catch {
      // An absent or malformed thumbnail can use YouTube's default.
    }
  }
  return videoThumbnail(videoId);
}

export function decodePlaylist(value: unknown) {
  const raw = isObject(value) ? value : {};
  const rawItems: unknown[] = Array.isArray(raw.items) ? raw.items : [];
  const seen = new Set<string>();
  const items: PlaylistItem[] = [];
  for (const entry of rawItems) {
    if (!isObject(entry) || !isYouTubeVideoId(entry.videoId) || seen.has(entry.videoId)) continue;
    seen.add(entry.videoId);
    const position = items.length + 1;
    items.push({
      videoId: entry.videoId,
      title: typeof entry.title === 'string' && entry.title.trim() ? entry.title : `المقطع ${position}`,
      durationSeconds: typeof entry.durationSeconds === 'number' && Number.isFinite(entry.durationSeconds) && entry.durationSeconds > 0
        ? Math.floor(entry.durationSeconds)
        : null,
      thumbnailUrl: readThumbnail(entry.thumbnailUrl, entry.videoId),
      position,
    });
  }

  return {
    items,
    errorCode: readPlaylistError(raw),
    incomplete: raw.isComplete === false || items.length < rawItems.length,
    expectedCount: typeof raw.expectedCount === 'number' && Number.isSafeInteger(raw.expectedCount) && raw.expectedCount >= items.length
      ? raw.expectedCount
      : null,
  };
}
