import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export type Classification = 'تعليمي' | 'ترفيهي' | 'تربوي' | 'ديني';

const CLASSIFICATIONS = new Set<string>(['تعليمي', 'ترفيهي', 'تربوي', 'ديني']);
const EMPTY: ReadonlyMap<string, Classification> = new Map();
let cache: ReadonlyMap<string, Classification> | null = null;
let pending: Promise<ReadonlyMap<string, Classification>> | null = null;

function loadAll(): Promise<ReadonlyMap<string, Classification>> {
  if (cache) return Promise.resolve(cache);
  if (pending) return pending;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 5000);
  pending = (async () => {
    try {
      const { data, error } = await supabase
        .from('works_catalog')
        .select('name, classification')
        .not('classification', 'is', null)
        .retry(false)
        .abortSignal(controller.signal);
      if (error) throw error;
      const map = new Map<string, Classification>();
      (data ?? []).forEach((row) => {
        if (row?.name && row.classification && CLASSIFICATIONS.has(row.classification)) {
          map.set(row.name, row.classification as Classification);
        }
      });
      cache = map;
      return map;
    } catch {
      // A later visit can retry after a transient classification outage.
      return EMPTY;
    }
  })().finally(() => {
    window.clearTimeout(timer);
    pending = null;
  });
  return pending;
}

export function useClassifications() {
  const [map, setMap] = useState(cache ?? EMPTY);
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
