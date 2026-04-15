import { useState, useEffect, useCallback } from 'react';

export interface FavoriteItem {
  name: string;
  description: string;
  link: string;
  androidLink?: string;
  iosLink?: string;
  type: string;
  ageGroup: string; // '3-5' | '6-8' | '9+'
}

const STORAGE_KEY = 'rayahin-favorites';

function loadFavorites(): FavoriteItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites: FavoriteItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

// Create a unique key for a work item
function getItemKey(item: { name: string; link: string; ageGroup?: string }) {
  return `${item.name}||${item.link}`;
}

export function useFavorites(ageGroup: string) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(loadFavorites);

  // Listen for changes from other components/tabs
  useEffect(() => {
    const handler = () => setFavorites(loadFavorites());
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const isFavorite = useCallback((name: string, link: string) => {
    return favorites.some(f => getItemKey(f) === `${name}||${link}`);
  }, [favorites]);

  const toggleFavorite = useCallback((item: { name: string; description: string; link: string; androidLink?: string; iosLink?: string; type: string }) => {
    setFavorites(prev => {
      const key = getItemKey({ name: item.name, link: item.link });
      const exists = prev.some(f => getItemKey(f) === key);
      const next = exists
        ? prev.filter(f => getItemKey(f) !== key)
        : [...prev, { ...item, ageGroup }];
      saveFavorites(next);
      return next;
    });
  }, [ageGroup]);

  const favoritesForCurrentAge = favorites.filter(f => f.ageGroup === ageGroup);
  const allFavorites = favorites;

  return { favorites: allFavorites, favoritesForCurrentAge, isFavorite, toggleFavorite, favoritesCount: allFavorites.length };
}
