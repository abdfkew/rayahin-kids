import { useEffect, useRef, useState } from 'react';
import { unclassifiedCatalogs } from '@/lib/catalogVisit';

export type Classification = 'تعليمي' | 'ترفيهي' | 'تربوي' | 'ديني';

const CLASSIFICATIONS = new Set<string>(['تعليمي', 'ترفيهي', 'تربوي', 'ديني']);
const EMPTY: ReadonlyMap<string, Classification> = new Map();
let cache: ReadonlyMap<string, Classification> | null = null;
let pending: Promise<ReadonlyMap<string, Classification> | null> | null = null;

function loadAll(): Promise<ReadonlyMap<string, Classification> | null> {
  if (cache) return Promise.resolve(cache);
  if (pending) return pending;
  pending = (async () => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    try {
      const { supabase } = await import('@/integrations/supabase/client');
      if (controller.signal.aborted) return null;
      const { data, error } = await supabase
        .from('works_catalog')
        .select('name, classification')
        .not('classification', 'is', null)
        .retry(false)
        .abortSignal(controller.signal);
      if (error || controller.signal.aborted) return null;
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
      return null;
    } finally {
      window.clearTimeout(timer);
    }
  })().finally(() => {
    pending = null;
  });
  return pending;
}

export function useClassifications(slug: string) {
  const locked = useRef(unclassifiedCatalogs.has(slug));
  const [map, setMap] = useState(() => locked.current ? null : cache);

  useEffect(() => {
    let active = true;
    void loadAll().then((result) => {
      // Replacing the shelves mid-scroll can move both the visible cards and focus.
      // A later visit from the homepage starts with the cached classifications.
      if (active && result && !locked.current && window.scrollY === 0) setMap(result);
    });
    return () => {
      active = false;
    };
  }, []);

  return {
    map: map ?? EMPTY,
    ready: map !== null,
    lockLayout: () => {
      locked.current = true;
      if (!map) unclassifiedCatalogs.add(slug);
    },
  };
}
