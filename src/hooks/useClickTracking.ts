import { useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

const VISITOR_ID_KEY = 'rayahin-visitor-id';

function getVisitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_ID_KEY);
    if (!id) {
      id = (typeof crypto !== 'undefined' && 'randomUUID' in crypto)
        ? crypto.randomUUID()
        : `v_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(VISITOR_ID_KEY, id);
    }
    return id;
  } catch {
    return 'anonymous';
  }
}

export interface TrackableWork {
  name: string;
  description?: string;
  link: string;
  type?: string;
}

// Silent — never throws to UI. Records every click (no dedupe).
async function recordClick(work: TrackableWork, ageGroup: string, overrideLink?: string) {
  try {
    await supabase.from('clicks_tracking').insert({
      visitor_id: getVisitorId(),
      work_name: work.name,
      work_link: overrideLink ?? work.link,
      work_type: work.type ?? null,
      work_description: work.description ?? null,
      age_group: ageGroup,
    });
  } catch {
    // silent
  }
}

export function useClickTracking(ageGroup: string) {
  const trackClick = useCallback(
    (work: TrackableWork, overrideLink?: string) => {
      // Fire and forget — don't block navigation
      recordClick(work, ageGroup, overrideLink);
    },
    [ageGroup]
  );

  return { trackClick };
}
