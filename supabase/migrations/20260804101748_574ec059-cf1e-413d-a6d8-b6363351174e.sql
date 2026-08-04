ALTER TABLE public.works_catalog ADD COLUMN IF NOT EXISTS content_type TEXT;
ALTER TABLE public.works_catalog ADD COLUMN IF NOT EXISTS android_link TEXT;
ALTER TABLE public.works_catalog ADD COLUMN IF NOT EXISTS ios_link TEXT;
ALTER TABLE public.works_catalog ADD COLUMN IF NOT EXISTS thumbnail_url TEXT;
ALTER TABLE public.works_catalog ADD COLUMN IF NOT EXISTS review_status TEXT NOT NULL DEFAULT 'reviewed';
ALTER TABLE public.works_catalog ADD COLUMN IF NOT EXISTS sort_order INTEGER NOT NULL DEFAULT 0;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'works_catalog_review_status_check') THEN
    ALTER TABLE public.works_catalog ADD CONSTRAINT works_catalog_review_status_check CHECK (review_status IN ('draft','reviewed','featured'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_works_catalog_content_type ON public.works_catalog (content_type);
CREATE INDEX IF NOT EXISTS idx_works_catalog_review_status ON public.works_catalog (review_status);
CREATE INDEX IF NOT EXISTS idx_works_catalog_sort_order ON public.works_catalog (sort_order);

UPDATE public.works_catalog
SET content_type = CASE
  WHEN category ILIKE '%كرتون%' THEN 'كرتون'
  WHEN category ILIKE '%فاصل%' THEN 'فاصل'
  WHEN category ILIKE '%برنامج%' THEN 'برنامج'
  WHEN category ILIKE '%أناشيد%' THEN 'أناشيد'
  WHEN category ILIKE '%تطبيق%' THEN 'تطبيقات'
  WHEN category ILIKE '%قرآن%' OR category ILIKE '%قران%' THEN 'القرآن الكريم'
  ELSE NULL
END
WHERE content_type IS NULL;

CREATE POLICY "Anyone can delete favorites"
ON public.favorites_tracking FOR DELETE TO anon, authenticated USING (true);

CREATE POLICY "Anyone can update favorites"
ON public.favorites_tracking FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

GRANT UPDATE, DELETE ON public.favorites_tracking TO anon, authenticated;