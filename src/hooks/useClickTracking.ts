import { useCallback } from 'react';
import { getVisitorId } from '@/lib/visitorId';

export interface TrackableWork {
  name: string;
  description?: string;
  link: string;
  type?: string;
}

// Silent — never throws to UI. Records every click (no dedupe).
async function recordClick(work: TrackableWork, ageGroup: string, overrideLink?: string) {
  try {
    const { supabase } = await import('@/integrations/supabase/client');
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
