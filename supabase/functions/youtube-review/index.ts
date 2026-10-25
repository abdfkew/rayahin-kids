import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import inventory from './inventory.json' with { type: 'json' };
import { compareEpisodes, trustworthyComplete, type Observation } from './rules.ts';

const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return reply({ error: 'method_not_allowed' }, 405);
  const origin = Deno.env.get('SUPABASE_URL');
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!origin || !key) return reply({ error: 'configuration' }, 503);
  const db = createClient(origin, key, { auth: { persistSession: false } });
  const { data: config, error: configError } = await db.from('youtube_review_config')
    .select('callback_token').eq('id', true).single();
  const token = req.headers.get('x-review-token');
  if (configError || !token || token !== config?.callback_token) return reply({ error: 'unauthorized' }, 401);
  try {
    const body = await req.json();
    if (body.kind === 'start') {
      const runId = crypto.randomUUID();
      const { data, error } = await db.rpc('enqueue_youtube_reviews', {
        p_run_id: runId, p_links: inventory.map(link => ({ link })),
      });
      if (error) throw new Error('enqueue_failed');
      return reply({ runId, queued: data });
    }
    if (body.kind !== 'check' || typeof body.runId !== 'string' ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.runId) ||
      !inventory.includes(body.link)) return reply({ error: 'invalid_request' }, 400);
    const { data: existing } = await db.from('youtube_review_results').select('id')
      .eq('run_id', body.runId).eq('source_link', body.link).maybeSingle();
    if (existing) return reply({ status: 'already_checked' });
    const url = new URL(body.link);
    const list = url.searchParams.get('list');
    const video = url.hostname === 'youtu.be' ? url.pathname.split('/')[1] : url.searchParams.get('v');
    const targetKind = list ? 'playlist' : video ? 'video' : 'channel';
    let observation: Observation = {};
    let status = 'unresolved';
    let count: number | null = null;
    try {
      if (list) {
        const response = await fetch(`${origin}/functions/v1/youtube-playlist`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', apikey: key },
          body: JSON.stringify({ playlistId: list }), signal: AbortSignal.timeout(120000),
        });
        observation = await response.json();
        status = !response.ok ? 'network' : observation.errorCode ??
          (trustworthyComplete(observation) ? 'complete' : 'partial');
        count = Array.isArray(observation.items) ? observation.items.length : null;
      } else if (video) {
        const response = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${video}`)}&format=json`, {
          signal: AbortSignal.timeout(20000),
        });
        if (response.ok) {
          const metadata = await response.json();
          observation = { isComplete: true, items: [{ videoId: video, title: metadata.title }] };
          status = 'complete'; count = 1;
        } else status = response.status >= 500 || response.status === 429 ? 'network' : 'unavailable_or_restricted';
      }
    } catch { status = 'network'; }
    const complete = status === 'complete' && trustworthyComplete(observation);
    const { data: previous, error: previousError } = await db.from('youtube_review_results')
      .select('items').eq('source_link', body.link).eq('is_complete', true)
      .order('checked_at', { ascending: false }).limit(1).maybeSingle();
    if (previousError) throw new Error('baseline_read_failed');
    const changes = complete ? compareEpisodes(previous?.items ?? null, observation) : null;
    const { error } = await db.from('youtube_review_results').upsert({
      run_id: body.runId, source_link: body.link, target_kind: targetKind,
      status, is_complete: complete, total_count: count,
      items: observation.items ?? null, warning: observation.warning ?? null, changes,
    }, { onConflict: 'run_id,source_link', ignoreDuplicates: true });
    if (error) throw new Error('save_failed');
    return reply({ status, isComplete: complete, totalCount: count });
  } catch { return reply({ error: 'review_failed' }, 500); }
});