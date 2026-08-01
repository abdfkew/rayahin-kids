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

function deepCollect(node: unknown, out: Item[], seen: Set<string>) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const n of node) deepCollect(n, out, seen);
    return;
  }
  const obj = node as Record<string, any>;
  const r = obj.playlistVideoRenderer;
  if (r && typeof r.videoId === "string" && !seen.has(r.videoId)) {
    seen.add(r.videoId);
    const title =
      r.title?.runs?.[0]?.text ?? r.title?.simpleText ?? "";
    const thumbs = r.thumbnail?.thumbnails ?? [];
    out.push({
      videoId: r.videoId,
      title,
      thumbnail:
        thumbs[thumbs.length - 1]?.url ??
        `https://i.ytimg.com/vi/${r.videoId}/hqdefault.jpg`,
      duration: r.lengthText?.simpleText ?? null,
      index: out.length + 1,
    });
  }
  for (const key of Object.keys(obj)) {
    if (key === "playlistVideoRenderer") continue;
    deepCollect(obj[key], out, seen);
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const url = new URL(req.url);
    const playlistId =
      url.searchParams.get("playlistId") ??
      (req.method === "POST" ? (await req.json().catch(() => ({})))?.playlistId : null);

    if (!playlistId) {
      return new Response(JSON.stringify({ error: "playlistId is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const res = await fetch(
      `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}&hl=ar`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36",
          "Accept-Language": "ar,en;q=0.8",
        },
      },
    );

    if (!res.ok) {
      return new Response(JSON.stringify({ error: "failed to load playlist" }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const html = await res.text();
    const marker = "var ytInitialData = ";
    const start = html.indexOf(marker);
    let items: Item[] = [];
    let playlistTitle: string | null = null;

    if (start !== -1) {
      const from = start + marker.length;
      const end = html.indexOf(";</script>", from);
      const json = html.slice(from, end === -1 ? undefined : end);
      try {
        const data = JSON.parse(json);
        const seen = new Set<string>();
        deepCollect(data, items, seen);
        playlistTitle =
          data?.metadata?.playlistMetadataRenderer?.title ??
          data?.header?.playlistHeaderRenderer?.title?.simpleText ??
          null;
      } catch (_e) {
        items = [];
      }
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
