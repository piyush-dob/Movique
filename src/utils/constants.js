import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
  // Dark Theme Colors
  dark: {
    background: '#07050F',
    surface: 'rgba(255, 255, 255, 0.06)',
    surfaceBorder: 'rgba(255, 255, 255, 0.1)',
    cardBg: '#13111C',
    text: '#FFFFFF',
    textSecondary: '#9CA3AF',
    textMuted: '#6B7280',
    primary: '#8B5CF6', // Electric Violet
    secondary: '#EC4899', // Hot Pink
    accent: '#F59E0B', // Glowing Amber
    success: '#10B981',
    error: '#EF4444',
    gradientStart: '#7C3AED',
    gradientEnd: '#DB2777',
    statusBar: 'light',
  },
  // Light Theme Colors
  light: {
    background: '#FAFAFE',
    surface: 'rgba(0, 0, 0, 0.04)',
    surfaceBorder: 'rgba(0, 0, 0, 0.08)',
    cardBg: '#FFFFFF',
    text: '#0F0926',
    textSecondary: '#4B5563',
    textMuted: '#9CA3AF',
    primary: '#6D28D9', // Deep Violet
    secondary: '#DB2777', // Magenta
    accent: '#D97706', // Amber
    success: '#059669',
    error: '#DC2626',
    gradientStart: '#6D28D9',
    gradientEnd: '#C026D3',
    statusBar: 'dark',
  }
};

export const LAYOUT = {
  window: {
    width,
    height,
  },
  isSmallDevice: width < 375,
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    round: 9999,
  }
};

export const MOVIQUE_STORAGE_KEYS = {
  USER_SESSION: 'movique_user_session',
  WATCHLIST: 'movique_watchlist',
  DOWNLOADS: 'movique_downloads',
  WATCH_HISTORY: 'movique_watch_history',
  APP_THEME: 'movique_app_theme',
  RECENT_SEARCHES: 'movique_recent_searches',
};
