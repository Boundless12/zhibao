import { useState, useCallback } from 'react';
import { getFavorites, toggleFavorite } from '../services/storage';

interface UseFavoritesReturn {
  favorites: string[];
  isFavorite: (tipId: string) => boolean;
  toggle: (tipId: string) => Promise<boolean>;
  refresh: () => Promise<void>;
}

export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<string[]>([]);

  const refresh = useCallback(async () => {
    const favs = await getFavorites();
    setFavorites(favs);
  }, []);

  const isFavorite = useCallback(
    (tipId: string) => favorites.includes(tipId),
    [favorites],
  );

  const toggle = useCallback(async (tipId: string) => {
    const nowFavorite = await toggleFavorite(tipId);
    setFavorites((prev) => {
      if (nowFavorite) return [...prev, tipId];
      return prev.filter((id) => id !== tipId);
    });
    return nowFavorite;
  }, []);

  return { favorites, isFavorite, toggle, refresh };
}
