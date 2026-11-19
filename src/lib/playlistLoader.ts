import { decodePlaylist, readPlaylistError } from './playlist';

type Playlist = ReturnType<typeof decodePlaylist>;

const CACHE_MS = 60 * 60 * 1000;
const CACHE_LIMIT = 5;
const cache = new Map<string, { playlist: Playlist; expires: number }>();

export function readCachedPlaylist(playlistId: string | undefined): Playlist | null {
  const entry = playlistId ? cache.get(playlistId) : undefined;
  return entry && entry.expires > Date.now() ? entry.playlist : null;
}

function checkAbort(signal: AbortSignal) {
  if (signal.aborted) throw new DOMException('The playlist request was aborted', 'AbortError');
}

export async function loadPlaylist(playlistId: string, signal: AbortSignal, refresh = false): Promise<Playlist> {
  checkAbort(signal);
  if (refresh) cache.delete(playlistId);
  const cached = readCachedPlaylist(playlistId);
  if (cached) return cached;

  const { supabase } = await import('@/integrations/supabase/client');
  checkAbort(signal);
  // The endpoint allows caching complete GET responses. An explicit retry fetches afresh.
  const name = refresh ? 'youtube-playlist' : `youtube-playlist?playlistId=${encodeURIComponent(playlistId)}`;
  const options = refresh ? { method: 'POST' as const, body: { playlistId } } : { method: 'GET' as const };
  const { data, error, response } = await supabase.functions.invoke<unknown>(name, {
    ...options, signal, timeout: 120_000,
  });
  checkAbort(signal);

  if (error || !data) {
    const body: unknown = response && !response.ok ? await response.json().catch(() => null) : null;
    checkAbort(signal);
    return decodePlaylist({ errorCode: readPlaylistError(body) ?? 'network' });
  }

  const playlist = decodePlaylist(data);
  const complete = typeof data === 'object' && 'isComplete' in data && data.isComplete === true;
  if (complete && playlist.items.length && !playlist.incomplete && !playlist.errorCode) {
    cache.delete(playlistId);
    cache.set(playlistId, { playlist, expires: Date.now() + CACHE_MS });
    if (cache.size > CACHE_LIMIT) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) cache.delete(oldest);
    }
  }
  return playlist;
}
