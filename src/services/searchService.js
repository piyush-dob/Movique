import moviesData from '../data/movies.json';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOVIQUE_STORAGE_KEYS } from '../utils/constants';
import { delay } from '../utils/helpers';

export const searchService = {
  /**
   * Search movies locally from JSON by title, description, genres or cast
   */
  searchMovies: async (query, genreFilter = null) => {
    await delay(450); // Simulation lag
    
    let results = moviesData;

    if (query && query.trim() !== '') {
      const q = query.toLowerCase().trim();
      results = results.filter(movie => 
        movie.title.toLowerCase().includes(q) ||
        movie.description.toLowerCase().includes(q) ||
        movie.genres.some(g => g.toLowerCase().includes(q)) ||
        movie.cast.some(c => c.name.toLowerCase().includes(q))
      );
    }

    if (genreFilter && genreFilter !== 'All') {
      results = results.filter(movie =>
        movie.genres.some(g => g.toLowerCase() === genreFilter.toLowerCase())
      );
    }

    return results;
  },

  /**
   * Fetch recent search terms from AsyncStorage
   */
  getRecentSearches: async () => {
    try {
      const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.RECENT_SEARCHES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  /**
   * Save a search term to recent searches list
   */
  saveRecentSearch: async (query) => {
    if (!query || query.trim() === '') return [];
    try {
      const searches = await searchService.getRecentSearches();
      const filtered = searches.filter(s => s.toLowerCase() !== query.toLowerCase().trim());
      const updated = [query.trim(), ...filtered].slice(0, 10);
      await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.RECENT_SEARCHES, JSON.stringify(updated));
      return updated;
    } catch (e) {
      return [];
    }
  },

  /**
   * Clear all recent searches
   */
  clearRecentSearches: async () => {
    try {
      await AsyncStorage.removeItem(MOVIQUE_STORAGE_KEYS.RECENT_SEARCHES);
      return [];
    } catch (e) {
      return [];
    }
  }
};
