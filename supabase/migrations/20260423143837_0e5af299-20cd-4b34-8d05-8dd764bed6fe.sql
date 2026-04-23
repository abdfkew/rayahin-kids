-- Add classification column to works_catalog
ALTER TABLE public.works_catalog 
ADD COLUMN IF NOT EXISTS classification TEXT;

-- Add classification column to works_catalog_simple as well
ALTER TABLE public.works_catalog_simple
ADD COLUMN IF NOT EXISTS classification TEXT;

-- Index to speed up filtering by classification
CREATE INDEX IF NOT EXISTS idx_works_catalog_classification 
ON public.works_catalog (classification);