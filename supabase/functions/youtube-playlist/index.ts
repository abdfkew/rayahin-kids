const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface Item {
  videoId: string;
  title: string;
  thumbnail: string;
  duration: string | null;
  index: number;
}

// deep search helper
function findAll(node: unknown, key: string, out: any[]) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const n of node) findAll(n, key, out);
    return;
  }
  for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
    if (k === key) out.push(v);
    else findAll(v, key, out);
  }
}

function firstValue(node: unknown, key: string): any {
  const out: any[] = [];
  findAll(node, key, out);
  return out[0];
}

function parseLockup(lockup: any, index: number): Item | null {
  const videoId = lockup?.contentId;
  if (typeof videoId !== "string" || !videoId) return null;
  const title =
    lockup?.metadata?.lockupMetadataViewModel?.title?.content ??
    firstValue(lockup?.metadata, "content") ??
    "";
  const sources = lockup?.contentImage?.thumbnailViewModel?.image?.sources ?? [];
  const thumbnail =
    sources[sources.length - 1]?.url ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const badge = firstValue(lockup?.contentImage, "thumbnailBadgeViewModel");
  const duration = typeof badge?.text === "string" ? badge.text : null;
  return { videoId, title, thumbnail, duration, index };
}

function parseLegacy(r: any, index: number): Item | null {
  const videoId = r?.videoId;
  if (typeof videoId !== "string" || !videoId) return null;
  const title = r?.title?.runs?.[0]?.text ?? r?.title?.simpleText ?? "";
  const thumbs = r?.thumbnail?.thumbnails ?? [];
  return {
    videoId,
    title,
    thumbnail: thumbs[thumbs.length - 1]?.url ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    duration: r?.lengthText?.simpleText ?? null,
    index,
  };
}

const CONTEXT = {
  client: { clientName: "WEB", clientVersion: "2.20240401.00.00", hl: "ar" },
};

async function browse(body: Record<string, unknown>) {
  const res = await fetch("https://www.youtube.com/youtubei/v1/browse?prettyPrint=false", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36",
    },
    body: JSON.stringify({ context: CONTEXT, ...body }),
  });
  if (!res.ok) throw new Error(`youtube responded ${res.status}`);
  return await res.json();
}

function collect(data: any, items: Item[], seen: Set<string>) {
  const lockups: any[] = [];
  findAll(data, "lockupViewModel", lockups);
  for (const l of lockups) {
    const item = parseLockup(l, items.length + 1);
    if (item && !seen.has(item.videoId)) {
      seen.add(item.videoId);
      items.push(item);
    }
  }
  const legacy: any[] = [];
  findAll(data, "playlistVideoRenderer", legacy);
  for (const r of legacy) {
    const item = parseLegacy(r, items.length + 1);
    if (item && !seen.has(item.videoId)) {
      seen.add(item.videoId);
      items.push(item);
    }
  }
  const conts: any[] = [];
  findAll(data, "continuationCommand", conts);
  return conts[0]?.token ?? null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const url = new URL(req.url);
    let playlistId = url.searchParams.get("playlistId");
    if (!playlistId && req.method === "POST") {
      const body = await req.json().catch(() => ({}));
      playlistId = body?.playlistId ?? null;
    }
    if (!playlistId) {
      return new Response(JSON.stringify({ error: "playlistId is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const first = await browse({ browseId: `VL${playlistId}` });
    const playlistTitle =
      first?.metadata?.playlistMetadataRenderer?.title ??
      first?.header?.playlistHeaderRenderer?.title?.simpleText ??
      null;

    const items: Item[] = [];
    const seen = new Set<string>();
    let token = collect(first, items, seen);

    let guard = 0;
    while (token && items.length < 300 && guard < 8) {
      guard++;
      const next = await browse({ continuation: token });
      const newToken = collect(next, items, seen);
      if (newToken === token) break;
      token = newToken;
    }

    return new Response(
      JSON.stringify({ playlistId, playlistTitle, count: items.length, items }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=3600",
        },
      },
    );
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
