import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOVIQUE_STORAGE_KEYS } from '../../utils/constants';

export const loadWatchlist = createAsyncThunk('watchlist/load', async () => {
  try {
    const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.WATCHLIST);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
});

export const toggleWatchlist = createAsyncThunk('watchlist/toggle', async (movie) => {
  try {
    const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.WATCHLIST);
    const watchlist = data ? JSON.parse(data) : [];
    const exists = watchlist.some(item => item.id === movie.id);
    
    let updated;
    if (exists) {
      updated = watchlist.filter(item => item.id !== movie.id);
    } else {
      updated = [...watchlist, movie];
    }
    
    await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.WATCHLIST, JSON.stringify(updated));
    return updated;
  } catch (error) {
    return [];
  }
});

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: {
    items: [],
    isLoading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadWatchlist.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadWatchlist.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading = false;
      })
      .addCase(loadWatchlist.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(toggleWatchlist.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  }
});

export default watchlistSlice.reducer;
