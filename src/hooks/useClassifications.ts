import { useEffect, useState } from 'react';

export type Classification = 'تعليمي' | 'ترفيهي' | 'تربوي' | 'ديني';

const CLASSIFICATIONS = new Set<string>(['تعليمي', 'ترفيهي', 'تربوي', 'ديني']);
const EMPTY: ReadonlyMap<string, Classification> = new Map();
const STORE_KEY = 'rayahin:classifications:v1';
function readStored(): ReadonlyMap<string, Classification> | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const entries = JSON.parse(raw) as Array<[string, string]>;
    return new Map(entries.filter(([, c]) => CLASSIFICATIONS.has(c)) as Array<[string, Classification]>);
  } catch {
    return null;
  }
}
// Device copy shows shelves instantly; the network copy refreshes it in the background.
let stored: ReadonlyMap<string, Classification> | null = typeof window !== 'undefined' ? readStored() : null;
let cache: ReadonlyMap<string, Classification> | null = null;
let pending: Promise<ReadonlyMap<string, Classification> | null> | null = null;

export function loadAll(): Promise<ReadonlyMap<string, Classification> | null> {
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
      stored = map;
      try { localStorage.setItem(STORE_KEY, JSON.stringify([...map])); } catch { /* storage full */ }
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

export function useClassifications(_slug: string) {
  const [map, setMap] = useState(() => cache ?? stored);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    void loadAll().then((result) => {
      if (!active) return;
      if (result) setMap(result);
      else setFailed(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return {
    map: map ?? EMPTY,
    /** True once shelves can be shown (classified, or loading gave up). */
    ready: map !== null || failed,
    lockLayout: () => {},
  };
}
