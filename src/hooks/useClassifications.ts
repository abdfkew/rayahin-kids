import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export type Classification = 'تعليمي' | 'ترفيهي' | 'تربوي' | 'ديني';

// Map work name → classification (loaded once from DB).
// Falls back gracefully when offline / row missing.
let cache: Record<string, Classification> | null = null;
let pending: Promise<Record<string, Classification>> | null = null;

async function loadAll(): Promise<Record<string, Classification>> {
  if (cache) return cache;
  if (pending) return pending;
  pending = (async () => {
    try {
      const { data } = await supabase
        .from('works_catalog')
        .select('name, classification')
        .not('classification', 'is', null);
      const map: Record<string, Classification> = {};
      (data ?? []).forEach((row: any) => {
        if (row?.name && row?.classification) {
          map[row.name as string] = row.classification as Classification;
        }
      });
      cache = map;
      return map;
    } catch {
      cache = {};
      return cache;
    } finally {
      pending = null;
    }
  })();
  return pending;
}

export function useClassifications() {
  const [map, setMap] = useState<Record<string, Classification>>(cache ?? {});
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let active = true;
    loadAll().then((m) => {
      if (!active) return;
      setMap(m);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { map, loading };
}
