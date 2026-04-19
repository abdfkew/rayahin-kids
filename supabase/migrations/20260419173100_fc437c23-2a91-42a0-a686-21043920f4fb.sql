-- جدول تتبع المفضلة لكل زائر مجهول
CREATE TABLE public.favorites_tracking (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  visitor_id TEXT NOT NULL,
  work_name TEXT NOT NULL,
  work_link TEXT NOT NULL,
  work_type TEXT,
  work_description TEXT,
  age_group TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(visitor_id, work_name, work_link)
);

-- تفعيل RLS
ALTER TABLE public.favorites_tracking ENABLE ROW LEVEL SECURITY;

-- السماح للجميع بالإضافة
CREATE POLICY "Anyone can insert favorites"
ON public.favorites_tracking
FOR INSERT
WITH CHECK (true);

-- السماح للجميع بالحذف (لمزامنة الإزالة)
CREATE POLICY "Anyone can delete favorites"
ON public.favorites_tracking
FOR DELETE
USING (true);

-- السماح للجميع بالتحديث
CREATE POLICY "Anyone can update favorites"
ON public.favorites_tracking
FOR UPDATE
USING (true);

-- لا نحتاج SELECT عام (فقط أنت من لوحة Cloud) - لكن نتركها مفتوحة لتسهيل أي تحليلات لاحقة
CREATE POLICY "Anyone can view favorites tracking"
ON public.favorites_tracking
FOR SELECT
USING (true);

-- فهرس لتحسين الأداء
CREATE INDEX idx_favorites_tracking_visitor ON public.favorites_tracking(visitor_id);
CREATE INDEX idx_favorites_tracking_work ON public.favorites_tracking(work_name, work_link);
CREATE INDEX idx_favorites_tracking_age_group ON public.favorites_tracking(age_group);

-- trigger لتحديث updated_at
CREATE TRIGGER update_favorites_tracking_updated_at
BEFORE UPDATE ON public.favorites_tracking
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();