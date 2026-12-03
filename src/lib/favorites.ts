import type { Work } from '@/types/work';

export type FavoriteWork = Omit<Work, 'type'> & { type: string };
export type FavoriteItem = FavoriteWork & { ageGroup: string };

export const FAVORITES_KEY = 'rayahin-favorites';

/** Keep valid entries from previously saved lists even if another entry is malformed. */
export function decodeFavorites(raw: string | null): FavoriteItem[] {
  try {
    const value: unknown = raw ? JSON.parse(raw) : null;
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is FavoriteItem => (
      item !== null && typeof item === 'object' &&
      typeof item.name === 'string' && typeof item.description === 'string' &&
      typeof item.link === 'string' && typeof item.type === 'string' &&
      typeof item.ageGroup === 'string' &&
      (item.androidLink === undefined || typeof item.androidLink === 'string') &&
      (item.iosLink === undefined || typeof item.iosLink === 'string')
    ));
  } catch {
    return [];
  }
}

export function workKey({ name, link }: Pick<Work, 'name' | 'link'>): string {
  return JSON.stringify([name, link]);
}
