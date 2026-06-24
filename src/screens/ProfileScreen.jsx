import React, { useEffect } from 'react';
import { StyleSheet, Text, View, Image, Pressable, ScrollView, Switch, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons, Feather } from '@expo/vector-icons';
import { logoutUser, toggleTheme } from '../redux/slices/authSlice';
import { clearWatchHistory, loadWatchHistory } from '../redux/slices/recentlyWatchedSlice';
import { setActiveMovie } from '../redux/slices/moviesSlice';
import { COLORS } from '../utils/constants';

export default function ProfileScreen({ navigation }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.auth.theme);
  const activeColors = COLORS[theme];

  // Redux Selectors
  const user = useSelector((state) => state.auth.user);
  const watchHistory = useSelector((state) => state.recentlyWatched.items);
  const downloadCount = useSelector((state) => state.downloads.items.length);
  const watchlistCount = useSelector((state) => state.watchlist.items.length);

  useEffect(() => {
    dispatch(loadWatchHistory());
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  const handleClearHistory = () => {
    dispatch(clearWatchHistory());
  };

  const handleMoviePress = (movie) => {
    dispatch(setActiveMovie(movie));
    navigation.navigate('Details');
  };

  if (!user) return null;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: activeColors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Profile Card */}
        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: theme === 'dark' ? '#13111C' : '#FFFFFF',
              borderColor: activeColors.surfaceBorder,
            },
          ]}
        >
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={[styles.name, { color: activeColors.text }]}>{user.name}</Text>
          <Text style={[styles.email, { color: activeColors.textSecondary }]}>{user.email}</Text>
          {user.isGuest && (
            <View style={[styles.guestBadge, { backgroundColor: 'rgba(236, 72, 153, 0.15)', borderColor: activeColors.secondary }]}>
              <Text style={[styles.guestBadgeText, { color: activeColors.secondary }]}>GUEST SESSION</Text>
            </View>
          )}
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#FFFFFF', borderColor: activeColors.surfaceBorder }]}>
            <Text style={[styles.statNum, { color: activeColors.primary }]}>{watchlistCount}</Text>
            <Text style={[styles.statLabel, { color: activeColors.textSecondary }]}>Watchlist</Text>
          </View>

          <View style={[styles.statBox, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#FFFFFF', borderColor: activeColors.surfaceBorder }]}>
            <Text style={[styles.statNum, { color: activeColors.secondary }]}>{downloadCount}</Text>
            <Text style={[styles.statLabel, { color: activeColors.textSecondary }]}>Downloads</Text>
          </View>
        </View>

        {/* Continue / Recently Watched History Section */}
        {watchHistory.length > 0 && (
          <View style={styles.historySection}>
            <View style={styles.historyHeader}>
              <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Recently Watched</Text>
              <Pressable onPress={handleClearHistory}>
                <Text style={[styles.clearLink, { color: activeColors.primary }]}>Clear History</Text>
              </Pressable>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.historyScroll}>
              {watchHistory.map((item) => (
                <Pressable key={item.id} onPress={() => handleMoviePress(item)} style={styles.historyItem}>
                  <Image source={{ uri: item.poster }} style={styles.historyPoster} />
                  <Text style={[styles.historyTitle, { color: activeColors.text }]} numberOfLines={1}>
                    {item.title}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Settings Card */}
        <Text style={[styles.sectionTitle, { color: activeColors.text, paddingHorizontal: 20, marginTop: 24, marginBottom: 12 }]}>
          App Settings
        </Text>
        <View
          style={[
            styles.settingsCard,
            {
              backgroundColor: theme === 'dark' ? '#13111C' : '#FFFFFF',
              borderColor: activeColors.surfaceBorder,
            },
          ]}
        >
          {/* Theme Switcher Setting */}
          <View style={styles.settingRow}>
            <View style={styles.settingLabelGroup}>
              <Ionicons name={theme === 'dark' ? 'moon' : 'sunny'} size={20} color={activeColors.primary} style={styles.settingIcon} />
              <Text style={[styles.settingText, { color: activeColors.text }]}>Dark Theme</Text>
            </View>
            <Switch
              value={theme === 'dark'}
              onValueChange={handleToggleTheme}
              trackColor={{ false: '#767577', true: activeColors.primary }}
              thumbColor={Platform.OS === 'ios' ? undefined : '#FFFFFF'}
            />
          </View>

          {/* Autoplay setting */}
          <View style={styles.settingRow}>
            <View style={styles.settingLabelGroup}>
              <Ionicons name="play-circle-outline" size={20} color={activeColors.primary} style={styles.settingIcon} />
              <Text style={[styles.settingText, { color: activeColors.text }]}>Autoplay Trailers</Text>
            </View>
            <Switch
              value={true}
              trackColor={{ false: '#767577', true: activeColors.primary }}
              thumbColor={Platform.OS === 'ios' ? undefined : '#FFFFFF'}
              disabled
            />
          </View>

          {/* Offline streaming setting */}
          <View style={[styles.settingRow, { borderBottomWidth: 0 }]}>
            <View style={styles.settingLabelGroup}>
              <Ionicons name="cellular-outline" size={20} color={activeColors.primary} style={styles.settingIcon} />
              <Text style={[styles.settingText, { color: activeColors.text }]}>WiFi Only Downloads</Text>
            </View>
            <Switch
              value={true}
              trackColor={{ false: '#767577', true: activeColors.primary }}
              thumbColor={Platform.OS === 'ios' ? undefined : '#FFFFFF'}
              disabled
            />
          </View>
        </View>

        {/* Logout Button */}
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutBtn,
            {
              backgroundColor: theme === 'dark' ? 'rgba(239, 68, 68, 0.1)' : '#FEE2E2',
              borderColor: activeColors.error,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <Feather name="log-out" size={18} color={activeColors.error} />
          <Text style={[styles.logoutText, { color: activeColors.error }]}>Log Out Session</Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: 130,
  },
  profileCard: {
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    borderWidth: 1,
    paddingVertical: 24,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: '#8B5CF6',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 13,
    marginBottom: 12,
  },
  guestBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 0.5,
  },
  guestBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 16,
  },
  statBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNum: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  historySection: {
    marginTop: 24,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  clearLink: {
    fontSize: 13,
    fontWeight: '600',
  },
  historyScroll: {
    paddingLeft: 20,
  },
  historyItem: {
    width: 100,
    marginRight: 14,
  },
  historyPoster: {
    width: 100,
    height: 140,
    borderRadius: 14,
    marginBottom: 6,
  },
  historyTitle: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    width: '100%',
  },
  settingsCard: {
    marginHorizontal: 20,
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 16,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  settingLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    marginRight: 12,
  },
  settingText: {
    fontSize: 14,
    fontWeight: '600',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 32,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
