
-- clicks_tracking: keep INSERT public, remove SELECT
DROP POLICY IF EXISTS "Anyone can view clicks tracking" ON public.clicks_tracking;

-- favorites_tracking: keep INSERT public, remove SELECT/UPDATE/DELETE
DROP POLICY IF EXISTS "Anyone can view favorites tracking" ON public.favorites_tracking;
DROP POLICY IF EXISTS "Anyone can update favorites" ON public.favorites_tracking;
DROP POLICY IF EXISTS "Anyone can delete favorites" ON public.favorites_tracking;

-- daily_journey_progress: remove all public policies (table not used from client)
DROP POLICY IF EXISTS "Anyone can view journey progress" ON public.daily_journey_progress;
DROP POLICY IF EXISTS "Anyone can create journey progress" ON public.daily_journey_progress;
DROP POLICY IF EXISTS "Anyone can update their journey progress" ON public.daily_journey_progress;

-- Fix function search_path
CREATE OR REPLACE FUNCTION public.get_random_content(p_purpose content_purpose, p_age_group age_group)
 RETURNS uuid
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  SELECT id FROM public.content 
  WHERE purpose = p_purpose AND age_group = p_age_group
  ORDER BY random() 
  LIMIT 1;
$function$;
