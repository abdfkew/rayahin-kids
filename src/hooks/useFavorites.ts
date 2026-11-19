import { useEffect, useMemo, useState } from 'react';
import { decodeFavorites, FAVORITES_KEY, workKey, type FavoriteItem, type FavoriteWork } from '@/lib/favorites';
import { getVisitorId } from '@/lib/visitorId';

let visitFavorites: FavoriteItem[] | undefined;

function loadFavorites(): FavoriteItem[] {
  if (visitFavorites) return visitFavorites;
  try {
    return decodeFavorites(localStorage.getItem(FAVORITES_KEY));
  } catch {
    return [];
  }
}

function saveFavorites(favorites: FavoriteItem[]) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    visitFavorites = undefined;
  } catch {
    // Keep favorites for the current visit when browser storage is unavailable.
    visitFavorites = favorites;
  }
}

async function trackAdd(item: FavoriteItem) {
  try {
    const { supabase } = await import('@/integrations/supabase/client');
    await supabase.from('favorites_tracking').insert({
      visitor_id: getVisitorId(),
      work_name: item.name,
      work_link: item.link,
      work_type: item.type,
      work_description: item.description,
      age_group: item.ageGroup,
    });
  } catch {
    // Tracking never blocks saving favorites on this device.
  }
}

export function useFavorites(ageGroup: string) {
  const [favorites, setFavorites] = useState(loadFavorites);
  const favoriteKeys = useMemo(() => new Set(favorites.map(workKey)), [favorites]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === FAVORITES_KEY || event.key === null) {
        setFavorites(loadFavorites());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function isFavorite(name: string, link: string) {
    return favoriteKeys.has(workKey({ name, link }));
  }

  function toggleFavorite(work: FavoriteWork) {
    const previous = loadFavorites();
    const key = workKey(work);
    const withoutWork = previous.filter((item) => workKey(item) !== key);
    const added = withoutWork.length === previous.length;
    const item = { ...work, ageGroup };
    const next = added ? [...previous, item] : withoutWork;

    saveFavorites(next);
    setFavorites(next);
    if (added) void trackAdd(item);
  }

  return { favorites, isFavorite, toggleFavorite };
}
