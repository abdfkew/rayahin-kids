export interface Episode { videoId: string; title: string }
export interface Observation {
  items?: Episode[];
  isComplete?: boolean;
  warning?: string;
  errorCode?: string;
}

// Audit baselines are deliberately stricter than playback responses.
export function trustworthyComplete(value: Observation): boolean {
  return value.isComplete === true && !value.errorCode && !value.warning &&
    Array.isArray(value.items) && value.items.length > 0;
}

export function compareEpisodes(previous: Episode[] | null, current: Observation) {
  if (!previous || !trustworthyComplete(current)) return null;
  const before = new Set(previous.map(item => item.videoId));
  const after = new Set((current.items ?? []).map(item => item.videoId));
  return {
    added: [...after].filter(id => !before.has(id)),
    noLongerListed: [...before].filter(id => !after.has(id)),
    orderChanged: previous.map(item => item.videoId).join(',') !==
      (current.items ?? []).map(item => item.videoId).join(','),
  };
}