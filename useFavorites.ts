import { useState, useEffect } from 'react';
import { favoritesService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { showMessage } from 'react-native-flash-message';

interface UseFavoritesReturn {
  favorites: string[];
  isLoading: boolean;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => Promise<void>;
  refreshFavorites: () => Promise<void>;
}

export const useFavorites = (): UseFavoritesReturn => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    if (isLoggedIn) {
      refreshFavorites();
    } else {
      setFavorites([]);
    }
  }, [isLoggedIn]);

  const refreshFavorites = async (): Promise<void> => {
    if (!isLoggedIn) return;
    
    try {
      setIsLoading(true);
      const response = await favoritesService.getFavorites();
      setFavorites(response.favorites || []);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isFavorite = (productId: string): boolean => {
    return favorites.includes(productId);
  };

  const toggleFavorite = async (productId: string): Promise<void> => {
    if (!isLoggedIn) {
      showMessage({
        message: 'Giriş Gerekli',
        description: 'Favorilere eklemek için giriş yapmalısınız',
        type: 'info',
      });
      return;
    }

    try {
      setIsLoading(true);
      const isCurrentlyFavorite = isFavorite(productId);
      
      if (isCurrentlyFavorite) {
        await favoritesService.removeFromFavorites(productId);
        setFavorites(prev => prev.filter(id => id !== productId));
        showMessage({
          message: 'Favorilerden kaldırıldı',
          type: 'info',
        });
      } else {
        await favoritesService.addToFavorites(productId);
        setFavorites(prev => [...prev, productId]);
        showMessage({
          message: 'Favorilere eklendi',
          type: 'success',
        });
      }
    } catch (error: any) {
      const message = error.response?.data?.message || 'İşlem gerçekleştirilemedi';
      showMessage({
        message: 'Hata',
        description: message,
        type: 'danger',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    favorites,
    isLoading,
    isFavorite,
    toggleFavorite,
    refreshFavorites,
  };
};