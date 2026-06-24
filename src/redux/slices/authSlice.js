import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOVIQUE_STORAGE_KEYS } from '../../utils/constants';

// Async thunks to load initial state
export const loadUserSession = createAsyncThunk('auth/loadSession', async () => {
  try {
    const sessionStr = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.USER_SESSION);
    const themeStr = await AsyncStorage.getItem(MOVIQUE_STORAGE_KEYS.APP_THEME);
    return {
      user: sessionStr ? JSON.parse(sessionStr) : null,
      theme: themeStr || 'dark',
    };
  } catch (error) {
    return { user: null, theme: 'dark' };
  }
});

export const loginUser = createAsyncThunk('auth/login', async ({ email, password }) => {
  // Simulate login
  const mockUser = {
    email,
    username: email.split('@')[0],
    name: email.split('@')[0].toUpperCase(),
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop',
  };
  await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.USER_SESSION, JSON.stringify(mockUser));
  return mockUser;
});

export const signupUser = createAsyncThunk('auth/signup', async ({ email, password, name }) => {
  // Simulate signup
  const mockUser = {
    email,
    username: email.split('@')[0],
    name: name || email.split('@')[0].toUpperCase(),
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop',
  };
  await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.USER_SESSION, JSON.stringify(mockUser));
  return mockUser;
});

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await AsyncStorage.removeItem(MOVIQUE_STORAGE_KEYS.USER_SESSION);
  return null;
});

export const toggleTheme = createAsyncThunk('auth/toggleTheme', async (_, { getState }) => {
  const currentTheme = getState().auth.theme;
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  await AsyncStorage.setItem(MOVIQUE_STORAGE_KEYS.APP_THEME, newTheme);
  return newTheme;
});

const initialState = {
  user: null,
  theme: 'dark',
  isLoading: true,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    skipAuthentication: (state) => {
      state.user = {
        username: 'guest',
        name: 'Guest Viewer',
        email: 'guest@movique.com',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop',
        isGuest: true,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // loadUserSession
      .addCase(loadUserSession.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadUserSession.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.theme = action.payload.theme;
        state.isLoading = false;
      })
      .addCase(loadUserSession.rejected, (state) => {
        state.isLoading = false;
      })
      // loginUser
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
      })
      // signupUser
      .addCase(signupUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
      })
      // logoutUser
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isLoading = false;
      })
      // toggleTheme
      .addCase(toggleTheme.fulfilled, (state, action) => {
        state.theme = action.payload;
      });
  },
});

export const { skipAuthentication } = authSlice.actions;
export default authSlice.reducer;
