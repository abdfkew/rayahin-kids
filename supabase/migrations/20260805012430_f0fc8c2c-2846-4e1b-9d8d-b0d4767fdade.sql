DROP POLICY IF EXISTS "Anyone can update favorites" ON public.favorites_tracking;
DROP POLICY IF EXISTS "Anyone can delete favorites" ON public.favorites_tracking;
REVOKE UPDATE, DELETE ON public.favorites_tracking FROM anon, authenticated;