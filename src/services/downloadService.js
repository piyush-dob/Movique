import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOVIQUE_STORAGE_KEYS } from '../utils/constants';

export const downloadService = {
  /**
   * Fetches all downloaded movies from AsyncStorage
   */
  getDownloads: async () => {
    try {
      const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.DOWNLOADS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error fetching downloads', e);
      return [];
    }
  },

  /**
   * Saves a downloaded movie record to AsyncStorage
   */
  downloadMovie: async (movie) => {
    try {
      const current = await downloadService.getDownloads();
      if (current.some(m => m.id === movie.id)) return current;
      
      const updated = [...current, { ...movie, downloadedAt: new Date().toISOString() }];
      await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.DOWNLOADS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error saving download', e);
      return [];
    }
  },

  /**
   * Deletes a downloaded movie record from AsyncStorage
   */
  removeDownload: async (movieId) => {
    try {
      const current = await downloadService.getDownloads();
      const updated = current.filter(m => m.id !== movieId);
      await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.DOWNLOADS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error deleting download', e);
      return [];
    }
  }
};
