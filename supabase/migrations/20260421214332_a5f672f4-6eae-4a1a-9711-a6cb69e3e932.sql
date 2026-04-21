-- Create a simplified copy of works_catalog without id/created_at/updated_at
-- This table is for viewing/export only and is not used by the website
CREATE TABLE public.works_catalog_simple (
  age_group TEXT NOT NULL,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  link TEXT NOT NULL
);

ALTER TABLE public.works_catalog_simple ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view works catalog simple"
ON public.works_catalog_simple
FOR SELECT
TO public
USING (true);

-- Copy all existing data from works_catalog
INSERT INTO public.works_catalog_simple (age_group, category, name, description, link)
SELECT age_group, category, name, description, link
FROM public.works_catalog;