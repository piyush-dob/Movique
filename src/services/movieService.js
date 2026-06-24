import moviesData from '../data/movies.json';
import { delay } from '../utils/helpers';

export const movieService = {
  /**
   * Retrieves all movies in the catalog
   */
  getAllMovies: async () => {
    await delay(600);
    return moviesData;
  },

  /**
   * Retrieves trending movies
   */
  getTrendingMovies: async () => {
    await delay(700);
    return moviesData.filter(movie => movie.isTrending);
  },

  /**
   * Retrieves popular movies
   */
  getPopularMovies: async () => {
    await delay(800);
    return moviesData.filter(movie => movie.isPopular);
  },

  /**
   * Retrieves recommended movies based on user preferences or random fallback
   */
  getRecommendedMovies: async (userPreferences = []) => {
    await delay(950);
    if (!userPreferences || userPreferences.length === 0) {
      return moviesData.filter(movie => movie.isRecommended);
    }
    // Simple logic: return movies that match user favorite genres
    return moviesData.filter(movie => 
      movie.genres.some(genre => userPreferences.includes(genre))
    );
  },

  /**
   * Retrieves movies filtering by genre
   */
  getMoviesByGenre: async (genre) => {
    await delay(500);
    if (genre === 'Trending') return moviesData.filter(m => m.isTrending);
    if (genre === 'For You') return moviesData.filter(m => m.isRecommended);
    return moviesData.filter(movie => 
      movie.genres.some(g => g.toLowerCase() === genre.toLowerCase())
    );
  }
};
