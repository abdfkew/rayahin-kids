-- Catalog table for all works (excluding Quran, applications, and anasheed)
CREATE TABLE public.works_catalog (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  age_group TEXT NOT NULL,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  link TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (age_group, name, link)
);

ALTER TABLE public.works_catalog ENABLE ROW LEVEL SECURITY;

-- Public can view (this is a public catalog)
CREATE POLICY "Anyone can view works catalog"
ON public.works_catalog
FOR SELECT
TO public
USING (true);

CREATE INDEX idx_works_catalog_age_group ON public.works_catalog (age_group);
CREATE INDEX idx_works_catalog_category ON public.works_catalog (category);

-- Auto-update updated_at
CREATE TRIGGER update_works_catalog_updated_at
BEFORE UPDATE ON public.works_catalog
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();