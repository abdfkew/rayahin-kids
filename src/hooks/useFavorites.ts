import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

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

// Background tracking with diagnostic logging
async function trackAdd(visitorId: string, item: FavoriteItem) {
  try {
    const { data, error } = await supabase.from('favorites_tracking').upsert(
      {
        visitor_id: visitorId,
        work_name: item.name,
        work_link: item.link,
        work_type: item.type,
        work_description: item.description,
        age_group: item.ageGroup,
      },
      { onConflict: 'visitor_id,work_name,work_link' }
    ).select();
    if (error) {
      console.error('[favorites] add error:', error, { visitorId, item });
    } else {
      console.log('[favorites] add ok:', data);
    }
  } catch (e) {
    console.error('[favorites] add exception:', e);
  }
}

async function trackRemove(visitorId: string, name: string, link: string) {
  try {
    const { error } = await supabase
      .from('favorites_tracking')
      .delete()
      .eq('visitor_id', visitorId)
      .eq('work_name', name)
      .eq('work_link', link);
    if (error) console.error('[favorites] remove error:', error);
    else console.log('[favorites] remove ok:', { name, link });
  } catch (e) {
    console.error('[favorites] remove exception:', e);
  }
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
    const visitorId = getVisitorId();
    setFavorites(prev => {
      const key = getItemKey({ name: item.name, link: item.link });
      const exists = prev.some(f => getItemKey(f) === key);
      const newItem: FavoriteItem = { ...item, ageGroup };
      const next = exists
        ? prev.filter(f => getItemKey(f) !== key)
        : [...prev, newItem];
      saveFavorites(next);

      // Silent background sync to Supabase
      if (exists) {
        trackRemove(visitorId, item.name, item.link);
      } else {
        trackAdd(visitorId, newItem);
      }

      return next;
    });
  }, [ageGroup]);

  const favoritesForCurrentAge = favorites.filter(f => f.ageGroup === ageGroup);
  const allFavorites = favorites;

  return { favorites: allFavorites, favoritesForCurrentAge, isFavorite, toggleFavorite, favoritesCount: allFavorites.length };
}
