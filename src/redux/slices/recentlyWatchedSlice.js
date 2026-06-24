import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOVIQUE_STORAGE_KEYS } from '../../utils/constants';

export const loadWatchHistory = createAsyncThunk('recentlyWatched/load', async () => {
  try {
    const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.WATCH_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
});

export const updateWatchHistory = createAsyncThunk(
  'recentlyWatched/update',
  async ({ movie, progress, timestamp }) => {
    try {
      const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.WATCH_HISTORY);
      const current = data ? JSON.parse(data) : [];
      
      // Filter out existing and put the new one at the start of the list
      const filtered = current.filter(item => item.id !== movie.id);
      const updated = [
        {
          ...movie,
          progress, // e.g., 0.45 for 45%
          timestamp, // e.g., "1h 15m" or elapsed seconds
          lastWatchedAt: new Date().toISOString()
        },
        ...filtered
      ].slice(0, 10); // Keep last 10 items
      
      await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.WATCH_HISTORY, JSON.stringify(updated));
      return updated;
    } catch (error) {
      return [];
    }
  }
);

export const clearWatchHistory = createAsyncThunk('recentlyWatched/clear', async () => {
  try {
    await AsyncStorage.removeItem(MOVIQUE_STORAGE_KEYS.WATCH_HISTORY);
    return [];
  } catch (error) {
    return [];
  }
});

const recentlyWatchedSlice = createSlice({
  name: 'recentlyWatched',
  initialState: {
    items: [],
    isLoading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadWatchHistory.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadWatchHistory.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading = false;
      })
      .addCase(loadWatchHistory.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateWatchHistory.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(clearWatchHistory.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  }
});

export default recentlyWatchedSlice.reducer;
