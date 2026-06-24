import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import moviesReducer from './slices/moviesSlice';
import watchlistReducer from './slices/watchlistSlice';
import downloadsReducer from './slices/downloadsSlice';
import recentlyWatchedReducer from './slices/recentlyWatchedSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    movies: moviesReducer,
    watchlist: watchlistReducer,
    downloads: downloadsReducer,
    recentlyWatched: recentlyWatchedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Turn off serialization warning for Date and JSON functions in local flow
    }),
});
