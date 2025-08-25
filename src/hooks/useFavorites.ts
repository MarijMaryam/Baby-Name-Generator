import { useState, useEffect, useCallback } from 'react';
import { GeneratedName, FavoriteNames } from '../types';

const FAVORITES_STORAGE_KEY = 'baby-name-favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteNames>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      console.log('Raw localStorage data:', stored);
      
      if (stored) {
        const parsedFavorites = JSON.parse(stored);
        console.log('Parsed favorites from localStorage:', parsedFavorites);
        setFavorites(parsedFavorites);
      } else {
        console.log('No favorites found in localStorage');
        setFavorites({});
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage:', error);
      setFavorites({});
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save favorites to localStorage whenever favorites change (but only after initial load)
  useEffect(() => {
    if (!isLoaded) return; // Don't save during initial load
    
    try {
      console.log('Saving favorites to localStorage:', favorites);
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
      console.log('Successfully saved to localStorage');
    } catch (error) {
      console.error('Failed to save favorites to localStorage:', error);
    }
  }, [favorites, isLoaded]);

  const addToFavorites = useCallback((name: GeneratedName) => {
    console.log('Adding to favorites:', name);
    setFavorites(prev => {
      const newFavorites = {
        ...prev,
        [name.name]: name
      };
      console.log('New favorites state after adding:', newFavorites);
      return newFavorites;
    });
  }, []);

  const removeFromFavorites = useCallback((nameKey: string) => {
    console.log('Removing from favorites:', nameKey);
    setFavorites(prev => {
      const newFavorites = { ...prev };
      delete newFavorites[nameKey];
      console.log('New favorites state after removal:', newFavorites);
      return newFavorites;
    });
  }, []);

  const isFavorite = useCallback((nameKey: string): boolean => {
    const result = nameKey in favorites;
    console.log(`Checking if ${nameKey} is favorite:`, result, 'Current favorites:', Object.keys(favorites));
    return result;
  }, [favorites]);

  const getFavoritesList = useCallback((): GeneratedName[] => {
    const favoritesList = Object.values(favorites);
    console.log('Getting favorites list:', favoritesList);
    return favoritesList;
  }, [favorites]);

  const clearAllFavorites = useCallback(() => {
    console.log('Clearing all favorites');
    setFavorites({});
  }, []);

  const favoritesCount = Object.keys(favorites).length;
  console.log('Current favorites count:', favoritesCount, 'Keys:', Object.keys(favorites));

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    getFavoritesList,
    clearAllFavorites,
    favoritesCount,
    isLoaded
  };
};