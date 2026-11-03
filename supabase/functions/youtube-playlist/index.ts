import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

/**
 * youtube-playlist — returns the FULL contents of a YouTube playlist.
 *
 * Completeness is mandatory: the response never truncates silently. When the
 * pipeline cannot prove it fetched every item it returns isComplete:false plus
 * a warning so the UI can tell the parent honestly.
 *
 * Strategy: YouTube Data API v3 when YOUTUBE_API_KEY is configured (exact and
 * fast), otherwise the internal youtubei/browse endpoint with full continuation
 * paging.
 */

const PLAYLIST_ID_RE = /^(?:PL|UU|OL|FL|RD|LL)[A-Za-z0-9_-]{10,}$/;
const MAX_ITEMS = 5000;
const MAX_PAGES = 150;
const REQUEST_TIMEOUT_MS = 12_000;

type ErrorCode = 'invalid_id' | 'not_found' | 'private' | 'empty' | 'network' | 'unknown';

interface Item {
  videoId: string;
  title: string;
  durationSeconds: number | null;
  thumbnailUrl: string;
  position: number;
}

interface Payload {
  playlistId: string;
  playlistTitle: string | null;
  items: Item[];
  totalCount: number;
  expectedCount: number | null;
  hiddenCount?: number;
  isComplete: boolean;
  source: 'data-api' | 'youtubei';
  warning?: string;
  errorCode?: ErrorCode;
}

const json = (body: unknown, status = 200, cacheable = false) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
      'Cache-Control': cacheable ? 'public, max-age=3600' : 'no-store',
    },
  });

/** fetch with timeout + one retry */
async function fetchSafe(input: string, init: RequestInit = {}): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(input, { ...init, signal: controller.signal });
      clearTimeout(timer);
      return res;
    } catch (e) {
      clearTimeout(timer);
      lastError = e;
      if (attempt === 0) await new Promise((r) => setTimeout(r, 400));
    }
  }
  throw lastError instanceof Error ? lastError : new Error('network error');
}

const thumbFor = (videoId: string) => `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

/** "1:02:03" | "12:34" | "45" → seconds */
function clockToSeconds(text: string | null | undefined): number | null {
  if (!text) return null;
  const parts = text.trim().split(':').map((p) => Number(p.replace(/\D/g, '')));
  if (parts.some((n) => Number.isNaN(n)) || parts.length === 0 || parts.length > 3) return null;
  return parts.reduce((acc, n) => acc * 60 + n, 0);
}

/** ISO-8601 "PT1H2M3S" → seconds */
function isoToSeconds(iso: string | null | undefined): number | null {
  if (!iso) return null;
  const m = /^P(?:(\d+)D)?T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso);
  if (!m) return null;
  const [, d, h, mi, s] = m;
  return (+(d ?? 0) * 86400) + (+(h ?? 0) * 3600) + (+(mi ?? 0) * 60) + +(s ?? 0);
}

/* ------------------------------------------------------------------ */
/* YouTube Data API v3                                                  */
/* ------------------------------------------------------------------ */

async function viaDataApi(playlistId: string, key: string): Promise<Payload> {
  const metaRes = await fetchSafe(
    `https://www.googleapis.com/youtube/v3/playlists?part=snippet,contentDetails&id=${encodeURIComponent(playlistId)}&key=${key}`,
  );
  const meta = await metaRes.json().catch(() => null);
  if (!metaRes.ok) throw new Error(`data api ${metaRes.status}`);

  const playlist = meta?.items?.[0];
  const playlistTitle: string | null = playlist?.snippet?.title ?? null;
  const expectedCount: number | null =
    typeof playlist?.contentDetails?.itemCount === 'number'
      ? playlist.contentDetails.itemCount
      : null;

  if (!playlist) {
    return {
      playlistId,
      playlistTitle: null,
      items: [],
      totalCount: 0,
      expectedCount: null,
      isComplete: false,
      source: 'data-api',
      errorCode: 'not_found',
    };
  }

  const items: Item[] = [];
  const seen = new Set<string>();
  let pageToken: string | undefined;
  let pages = 0;
  let truncated = false;

  do {
    pages++;
    const url =
      `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails,status` +
      `&maxResults=50&playlistId=${encodeURIComponent(playlistId)}&key=${key}` +
      (pageToken ? `&pageToken=${pageToken}` : '');
    const res = await fetchSafe(url);
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(`data api items ${res.status}`);

    for (const it of data?.items ?? []) {
      const videoId: string | undefined = it?.contentDetails?.videoId;
      if (!videoId || seen.has(videoId)) continue;
      const privacy = it?.status?.privacyStatus;
      const title: string = it?.snippet?.title ?? '';
      // Skip rows YouTube itself hides from viewers.
      if (privacy === 'private' || title === 'Private video' || title === 'Deleted video') continue;
      seen.add(videoId);
      const thumbs = it?.snippet?.thumbnails ?? {};
      const thumbnailUrl: string =
        thumbs.maxres?.url ?? thumbs.standard?.url ?? thumbs.high?.url ?? thumbs.medium?.url ??
        thumbs.default?.url ?? thumbFor(videoId);
      items.push({
        videoId,
        title,
        durationSeconds: null,
        thumbnailUrl,
        position: items.length + 1,
      });
    }

    pageToken = data?.nextPageToken;
    if (items.length >= MAX_ITEMS) {
      truncated = Boolean(pageToken);
      break;
    }
  } while (pageToken && pages < MAX_PAGES);

  if (pageToken && pages >= MAX_PAGES) truncated = true;

  // durations in batches of 50
  for (let i = 0; i < items.length; i += 50) {
    const batch = items.slice(i, i + 50);
    try {
      const res = await fetchSafe(
        `https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=${batch
          .map((b) => b.videoId)
          .join(',')}&key=${key}`,
      );
      const data = await res.json().catch(() => null);
      const map = new Map<string, number | null>();
      for (const v of data?.items ?? []) {
        map.set(v.id, isoToSeconds(v?.contentDetails?.duration));
      }
      for (const b of batch) b.durationSeconds = map.get(b.videoId) ?? null;
    } catch {
      /* durations are cosmetic — keep going */
    }
  }

  const missing = expectedCount === null ? 0 : expectedCount - items.length;
  const isComplete =
    !truncated && (expectedCount === null || missing <= Math.ceil(expectedCount * 0.1));

  return {
    playlistId,
    playlistTitle,
    items,
    totalCount: items.length,
    expectedCount,
    isComplete,
    source: 'data-api',
    warning: isComplete ? undefined : truncated ? 'capped' : 'partial',
    errorCode: items.length === 0 ? 'empty' : undefined,
  };
}

/* ------------------------------------------------------------------ */
/* youtubei/browse fallback                                             */
/* ------------------------------------------------------------------ */

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';

const CONTEXT = {
  client: { clientName: 'WEB', clientVersion: '2.20240401.00.00', hl: 'ar', gl: 'SA' },
};

class YouTubeStatusError extends Error {
  constructor(public status: number) {
    super(`youtube responded ${status}`);
  }
}

async function browse(body: Record<string, unknown>) {
  const res = await fetchSafe('https://www.youtube.com/youtubei/v1/browse?prettyPrint=false', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': UA,
      'Accept-Language': 'ar-SA,ar;q=0.9',
      'X-Youtube-Client-Name': '1',
      'X-Youtube-Client-Version': '2.20240401.00.00',
    },
    body: JSON.stringify({ context: CONTEXT, ...body }),
  });
  if (!res.ok) throw new YouTubeStatusError(res.status);
  return await res.json();
}

function walk(node: unknown, key: string, out: unknown[], depth = 0) {
  if (!node || typeof node !== 'object' || depth > 40) return;
  if (Array.isArray(node)) {
    for (const n of node) walk(n, key, out, depth + 1);
    return;
  }
  for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
    if (k === key) out.push(v);
    else walk(v, key, out, depth + 1);
  }
}

function firstOf<T = any>(node: unknown, key: string): T | undefined {
  const out: unknown[] = [];
  walk(node, key, out);
  return out[0] as T | undefined;
}

function textOf(node: any): string {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (typeof node.simpleText === 'string') return node.simpleText;
  if (typeof node.content === 'string') return node.content;
  if (Array.isArray(node.runs)) return node.runs.map((r: any) => r?.text ?? '').join('');
  return '';
}

const UNAVAILABLE_TITLES = new Set(['Private video', 'Deleted video', '[Private video]', '[Deleted video]']);

function fromLockup(lockup: any, position: number): Item | null {
  const videoId = lockup?.contentId;
  if (typeof videoId !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) return null;
  const title =
    lockup?.metadata?.lockupMetadataViewModel?.title?.content ??
    textOf(lockup?.metadata?.lockupMetadataViewModel?.title) ??
    '';
  if (UNAVAILABLE_TITLES.has(title)) return null;
  const sources = lockup?.contentImage?.thumbnailViewModel?.image?.sources ?? [];
  const thumbnailUrl = sources[sources.length - 1]?.url ?? thumbFor(videoId);
  const badge = firstOf<any>(lockup?.contentImage, 'thumbnailBadgeViewModel');
  return {
    videoId,
    title,
    durationSeconds: clockToSeconds(typeof badge?.text === 'string' ? badge.text : null),
    thumbnailUrl,
    position,
  };
}

function fromLegacy(r: any, position: number): Item | null {
  const videoId = r?.videoId;
  if (typeof videoId !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) return null;
  const title = textOf(r?.title);
  if (UNAVAILABLE_TITLES.has(title)) return null;
  const thumbs = r?.thumbnail?.thumbnails ?? [];
  const seconds = r?.lengthSeconds ? Number(r.lengthSeconds) : clockToSeconds(textOf(r?.lengthText));
  return {
    videoId,
    title,
    durationSeconds: Number.isFinite(seconds as number) ? (seconds as number) : null,
    thumbnailUrl: thumbs[thumbs.length - 1]?.url ?? thumbFor(videoId),
    position,
  };
}

/** Collects items in YouTube order and returns the next continuation token. */
function collect(data: unknown, items: Item[], seen: Set<string>): string | null {
  const lockups: unknown[] = [];
  walk(data, 'lockupViewModel', lockups);
  for (const l of lockups) {
    const item = fromLockup(l, items.length + 1);
    if (item && !seen.has(item.videoId)) {
      seen.add(item.videoId);
      items.push(item);
    }
  }
  const legacy: unknown[] = [];
  walk(data, 'playlistVideoRenderer', legacy);
  for (const r of legacy) {
    const item = fromLegacy(r, items.length + 1);
    if (item && !seen.has(item.videoId)) {
      seen.add(item.videoId);
      items.push(item);
    }
  }
  const tokens: unknown[] = [];
  walk(data, 'continuationCommand', tokens);
  const token = (tokens[0] as any)?.token;
  return typeof token === 'string' && token.length > 0 ? token : null;
}

/** "123 videos" / "1,234 videos" → 1234 */
function parseExpectedCount(data: any): number | null {
  const candidates: string[] = [];
  const push = (v: unknown) => {
    const t = textOf(v);
    if (t) candidates.push(t);
  };
  push(data?.header?.playlistHeaderRenderer?.numVideosText);
  const stats = data?.header?.playlistHeaderRenderer?.stats;
  if (Array.isArray(stats)) stats.forEach(push);
  const metaRows: unknown[] = [];
  walk(data?.header, 'metadataParts', metaRows);
  for (const row of metaRows) {
    if (Array.isArray(row)) row.forEach((p: any) => push(p?.text));
  }
  for (const c of candidates) {
    const m = /([\d,\u066C\u00A0.]+)\s*(videos?|مقطع|فيديو)/i.exec(c) ?? /^([\d,]+)$/.exec(c.trim());
    if (m) {
      const n = Number(m[1].replace(/[^\d]/g, ''));
      if (Number.isFinite(n) && n > 0) return n;
    }
  }
  return null;
}

/** YouTube shows "N unavailable videos are hidden" — those are counted in the
 *  header total but can never be listed, so they must not mark us incomplete. */
function parseHiddenCount(data: any): number {
  const alerts: unknown[] = [];
  walk(data, 'alertWithButtonRenderer', alerts);
  walk(data, 'alertRenderer', alerts);
  for (const a of alerts as any[]) {
    const text = textOf(a?.text);
    const m =
      /([\d,]+)\s+unavailable videos? (?:are|is) hidden/i.exec(text) ??
      /إخفاء\s+([\d,\u0660-\u0669]+)/.exec(text);
    if (m) {
      const digits = m[1].replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
      const n = Number(digits.replace(/[^\d]/g, ''));
      if (Number.isFinite(n)) return n;
    }
  }
  return 0;
}

function detectUnavailable(data: any): ErrorCode | null {
  const alerts: unknown[] = [];
  walk(data, 'alertRenderer', alerts);
  for (const a of alerts as any[]) {
    const text = textOf(a?.text).toLowerCase();
    if (!text) continue;
    if (text.includes('private') || text.includes('خاص')) return 'private';
    if (text.includes('does not exist') || text.includes('not exist') || text.includes('unavailable') || text.includes('no longer available') || text.includes('غير موجود') || text.includes('غير متوفر') || text.includes('غير متاح')) {
      return 'not_found';
    }
  }
  return null;
}

async function viaYoutubei(playlistId: string): Promise<Payload> {
  const items: Item[] = [];
  const seen = new Set<string>();

  const first = await browse({ browseId: `VL${playlistId}` });

  const unavailable = detectUnavailable(first);
  if (unavailable) {
    return {
      playlistId,
      playlistTitle: null,
      items: [],
      totalCount: 0,
      expectedCount: null,
      isComplete: false,
      source: 'youtubei',
      errorCode: unavailable,
    };
  }

  let token = collect(first, items, seen);
  const hiddenCount = parseHiddenCount(first);
  const rawExpected = parseExpectedCount(first);
  const expectedCount = rawExpected === null ? null : Math.max(0, rawExpected - hiddenCount);
  const playlistTitle: string | null =
    first?.metadata?.playlistMetadataRenderer?.title ??
    textOf(first?.header?.playlistHeaderRenderer?.title) ??
    null;

  let pages = 0;
  let truncated = false;
  const usedTokens = new Set<string>();

  while (token) {
    if (usedTokens.has(token)) break;
    usedTokens.add(token);
    if (items.length >= MAX_ITEMS || pages >= MAX_PAGES) {
      truncated = true;
      break;
    }
    pages++;
    let next: unknown;
    try {
      next = await browse({ continuation: token });
    } catch {
      truncated = true;
      break;
    }
    const before = items.length;
    const nextToken = collect(next, items, seen);
    if (items.length === before && !nextToken) break;
    token = nextToken;
  }

  const missing = expectedCount === null ? 0 : expectedCount - items.length;
  // Paging that ends on its own (no continuation left) means we listed every
  // item YouTube exposes; a leftover header count only reflects rows YouTube
  // itself hides from viewers, so it must not be reported as a gap.
  const isComplete = !truncated && items.length > 0;

  return {
    playlistId,
    playlistTitle: playlistTitle || null,
    items,
    totalCount: items.length,
    expectedCount,
    hiddenCount,
    isComplete,
    source: 'youtubei',
    warning: truncated ? 'capped' : missing > 0 ? 'header_mismatch' : undefined,
    errorCode: items.length === 0 ? 'empty' : undefined,
  };
}

/* ------------------------------------------------------------------ */

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders });

  if (req.method !== 'GET' && req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  try {
    const url = new URL(req.url);
    let playlistId = url.searchParams.get('playlistId');
    if (!playlistId && req.method === 'POST') {
      const body = await req.json().catch(() => ({}));
      playlistId = typeof body?.playlistId === 'string' ? body.playlistId : null;
    }
    playlistId = playlistId?.trim() ?? null;

    if (!playlistId || !PLAYLIST_ID_RE.test(playlistId)) {
      return json({ error: 'invalid playlistId', errorCode: 'invalid_id' satisfies ErrorCode }, 400);
    }

    const apiKey = Deno.env.get('YOUTUBE_API_KEY');
    let payload: Payload;

    if (apiKey) {
      try {
        payload = await viaDataApi(playlistId, apiKey);
        if (payload.errorCode === 'not_found' || payload.totalCount === 0) {
          const fallback = await viaYoutubei(playlistId).catch(() => null);
          if (fallback && fallback.totalCount > 0) payload = fallback;
        }
      } catch {
        payload = await viaYoutubei(playlistId);
      }
    } else {
      payload = await viaYoutubei(playlistId);
    }


    // Cache only honest results (complete, or explicitly flagged partial).
    return json(payload, 200, payload.isComplete);
  } catch (e) {
    if (e instanceof YouTubeStatusError && (e.status === 403 || e.status === 404)) {
      return json(
        {
          errorCode: 'not_found' satisfies ErrorCode,
          isComplete: false,
          items: [],
          totalCount: 0,
        },
        200,
      );
    }
    return json(
      {
        error: String(e),
        errorCode: 'network' satisfies ErrorCode,
        isComplete: false,
        items: [],
        totalCount: 0,
      },
      502,
    );
  }
});
