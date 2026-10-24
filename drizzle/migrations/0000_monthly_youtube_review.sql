CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;
CREATE TABLE public.youtube_review_config (
 id boolean PRIMARY KEY DEFAULT true CHECK (id),
 endpoint text NOT NULL,
 callback_token text NOT NULL DEFAULT encode(gen_random_bytes(32), 'hex')
);
GRANT ALL ON public.youtube_review_config TO service_role;
ALTER TABLE public.youtube_review_config ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.youtube_review_results (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 run_id uuid NOT NULL,
 source_link text NOT NULL,
 checked_at timestamptz NOT NULL DEFAULT now(),
 target_kind text NOT NULL,
 status text NOT NULL,
 is_complete boolean NOT NULL DEFAULT false,
 total_count integer,
 items jsonb,
 warning text,
 changes jsonb,
 UNIQUE(run_id, source_link)
);
GRANT ALL ON public.youtube_review_results TO service_role;
ALTER TABLE public.youtube_review_results ENABLE ROW LEVEL SECURITY;
CREATE INDEX youtube_review_latest ON public.youtube_review_results(source_link, checked_at DESC);
CREATE OR REPLACE FUNCTION public.enqueue_youtube_reviews(p_run_id uuid, p_links jsonb)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE cfg public.youtube_review_config; entry jsonb; queued integer := 0;
BEGIN
 SELECT * INTO STRICT cfg FROM public.youtube_review_config WHERE id;
 IF jsonb_typeof(p_links) <> 'array' OR jsonb_array_length(p_links) > 500 THEN RAISE EXCEPTION 'invalid links'; END IF;
 FOR entry IN SELECT value FROM jsonb_array_elements(p_links) LOOP
  PERFORM net.http_post(url := cfg.endpoint, headers := jsonb_build_object('Content-Type','application/json','x-review-token',cfg.callback_token), body := jsonb_build_object('kind','check','runId',p_run_id,'link',entry->>'link'), timeout_milliseconds := 180000);
  queued := queued + 1;
 END LOOP;
 RETURN queued;
END;
$$;
REVOKE ALL ON FUNCTION public.enqueue_youtube_reviews(uuid,jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.enqueue_youtube_reviews(uuid,jsonb) TO service_role;
CREATE OR REPLACE FUNCTION public.start_monthly_youtube_review()
RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE cfg public.youtube_review_config;
BEGIN
 SELECT * INTO STRICT cfg FROM public.youtube_review_config WHERE id;
 RETURN net.http_post(url := cfg.endpoint, headers := jsonb_build_object('Content-Type','application/json','x-review-token',cfg.callback_token), body := '{"kind":"start"}'::jsonb, timeout_milliseconds := 30000);
END;
$$;
REVOKE ALL ON FUNCTION public.start_monthly_youtube_review() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.start_monthly_youtube_review() TO service_role;