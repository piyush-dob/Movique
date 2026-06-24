import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOVIQUE_STORAGE_KEYS } from '../utils/constants';

export const watchlistService = {
  /**
   * Fetches the persisted watchlist from AsyncStorage
   */
  getWatchlist: async () => {
    try {
      const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.WATCHLIST);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error fetching watchlist', e);
      return [];
    }
  },

  /**
   * Adds a movie to the persisted watchlist
   */
  addToWatchlist: async (movie) => {
    try {
      const list = await watchlistService.getWatchlist();
      if (list.some(m => m.id === movie.id)) return list;
      
      const updated = [...list, movie];
      await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.WATCHLIST, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error adding to watchlist', e);
      return [];
    }
  },

  /**
   * Removes a movie from the persisted watchlist
   */
  removeFromWatchlist: async (movieId) => {
    try {
      const list = await watchlistService.getWatchlist();
      const updated = list.filter(m => m.id !== movieId);
      await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.WATCHLIST, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error removing from watchlist', e);
      return [];
    }
  }
};
