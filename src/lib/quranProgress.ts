/** Remembers the last opened surah and which surahs a child has opened (this device only). */
const LAST_KEY = 'rayahin:quran:last';
const VISITED_KEY = 'rayahin:quran:visited';

export interface LastSurah {
  name: string;
  link: string;
}

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const getLastSurah = (): LastSurah | null => {
  const v = read<LastSurah | null>(LAST_KEY, null);
  return v && typeof v.name === 'string' && typeof v.link === 'string' ? v : null;
};

export const getVisitedSurahs = (): Set<string> => {
  const v = read<unknown>(VISITED_KEY, []);
  return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
};

export const recordSurahVisit = (surah: LastSurah) => {
  try {
    localStorage.setItem(LAST_KEY, JSON.stringify(surah));
    const visited = getVisitedSurahs();
    visited.add(surah.link);
    localStorage.setItem(VISITED_KEY, JSON.stringify([...visited]));
  } catch {
    /* storage unavailable — progress is optional */
  }
};
