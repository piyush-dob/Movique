import { createSlice } from '@reduxjs/toolkit';
import moviesData from '../../data/movies.json';
import categoriesData from '../../data/categories.json';

const initialState = {
  movies: moviesData,
  categories: categoriesData,
  selectedCategoryId: 'cat_trending',
  trending: moviesData.filter(m => m.isTrending),
  popular: moviesData.filter(m => m.isPopular),
  recommended: moviesData.filter(m => m.isRecommended),
  activeMovie: null,
  recentSearches: [],
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    selectCategory: (state, action) => {
      state.selectedCategoryId = action.payload;
    },
    setActiveMovie: (state, action) => {
      state.activeMovie = action.payload;
    },
    setRecentSearches: (state, action) => {
      state.recentSearches = action.payload;
    },
    addRecentSearch: (state, action) => {
      const query = action.payload.trim();
      if (!query) return;
      
      const filtered = state.recentSearches.filter(q => q !== query);
      state.recentSearches = [query, ...filtered].slice(0, 10); // Keep last 10 searches
    },
    clearRecentSearches: (state) => {
      state.recentSearches = [];
    }
  }
});

export const { selectCategory, setActiveMovie, setRecentSearches, addRecentSearch, clearRecentSearches } = moviesSlice.actions;
export default moviesSlice.reducer;
