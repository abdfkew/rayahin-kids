-- Track every click/open of a work link (one row per click, not deduped)
CREATE TABLE public.clicks_tracking (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  visitor_id TEXT NOT NULL,
  work_name TEXT NOT NULL,
  work_link TEXT NOT NULL,
  work_type TEXT,
  work_description TEXT,
  age_group TEXT NOT NULL,
  clicked_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.clicks_tracking ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert clicks"
ON public.clicks_tracking
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "Anyone can view clicks tracking"
ON public.clicks_tracking
FOR SELECT
TO public
USING (true);

CREATE INDEX idx_clicks_tracking_work ON public.clicks_tracking (work_name, work_link);
CREATE INDEX idx_clicks_tracking_clicked_at ON public.clicks_tracking (clicked_at DESC);
CREATE INDEX idx_clicks_tracking_age_group ON public.clicks_tracking (age_group);