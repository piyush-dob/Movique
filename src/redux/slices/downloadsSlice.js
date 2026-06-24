import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOVIQUE_STORAGE_KEYS } from '../../utils/constants';

export const loadDownloads = createAsyncThunk('downloads/load', async () => {
  try {
    const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.DOWNLOADS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
});

export const saveDownload = createAsyncThunk('downloads/save', async (movie) => {
  try {
    const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.DOWNLOADS);
    const current = data ? JSON.parse(data) : [];
    const exists = current.some(item => item.id === movie.id);
    if (exists) return current;

    const updated = [...current, { ...movie, downloadedAt: new Date().toISOString() }];
    await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.DOWNLOADS, JSON.stringify(updated));
    return updated;
  } catch (error) {
    return [];
  }
});

export const removeDownload = createAsyncThunk('downloads/remove', async (movieId) => {
  try {
    const data = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.DOWNLOADS);
    const current = data ? JSON.parse(data) : [];
    const updated = current.filter(item => item.id !== movieId);
    await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.DOWNLOADS, JSON.stringify(updated));
    return updated;
  } catch (error) {
    return [];
  }
});

const downloadsSlice = createSlice({
  name: 'downloads',
  initialState: {
    items: [],
    downloading: {}, // { [movieId]: progress (0 to 100) }
    isLoading: false,
  },
  reducers: {
    startDownloading: (state, action) => {
      const { movieId } = action.payload;
      state.downloading[movieId] = 0;
    },
    setDownloadingProgress: (state, action) => {
      const { movieId, progress } = action.payload;
      if (state.downloading[movieId] !== undefined) {
        state.downloading[movieId] = progress;
      }
    },
    cancelDownloading: (state, action) => {
      const { movieId } = action.payload;
      delete state.downloading[movieId];
    },
    finishDownloading: (state, action) => {
      const { movieId } = action.payload;
      delete state.downloading[movieId];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadDownloads.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadDownloads.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading = false;
      })
      .addCase(loadDownloads.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(saveDownload.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(removeDownload.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  }
});

export const { startDownloading, setDownloadingProgress, cancelDownloading, finishDownloading } = downloadsSlice.actions;
export default downloadsSlice.reducer;
