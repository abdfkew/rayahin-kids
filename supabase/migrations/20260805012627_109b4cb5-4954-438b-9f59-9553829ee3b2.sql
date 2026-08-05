DROP POLICY IF EXISTS "Anyone can insert clicks" ON public.clicks_tracking;
CREATE POLICY "Visitors can log valid clicks"
ON public.clicks_tracking
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(visitor_id) BETWEEN 1 AND 128
  AND length(work_name) BETWEEN 1 AND 300
  AND length(work_link) BETWEEN 1 AND 2048
  AND work_link ~* '^https?://'
  AND age_group IN ('3-5', '6-8', '9+')
  AND (work_type IS NULL OR length(work_type) <= 100)
  AND (work_description IS NULL OR length(work_description) <= 2000)
);

DROP POLICY IF EXISTS "Anyone can insert favorites" ON public.favorites_tracking;
CREATE POLICY "Visitors can log valid favorites"
ON public.favorites_tracking
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(visitor_id) BETWEEN 1 AND 128
  AND length(work_name) BETWEEN 1 AND 300
  AND length(work_link) BETWEEN 1 AND 2048
  AND work_link ~* '^https?://'
  AND age_group IN ('3-5', '6-8', '9+')
  AND (work_type IS NULL OR length(work_type) <= 100)
  AND (work_description IS NULL OR length(work_description) <= 2000)
);