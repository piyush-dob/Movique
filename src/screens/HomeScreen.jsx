import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, RefreshControl, StatusBar, Platform, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import BannerSlider from '../components/BannerSlider';
import CategoryTabs from '../components/CategoryTabs';
import MovieCard from '../components/MovieCard';
import ContinueWatchingCard from '../components/ContinueWatchingCard';
import TrendingCard from '../components/TrendingCard';
import { selectCategory, setActiveMovie } from '../redux/slices/moviesSlice';
import { toggleWatchlist, loadWatchlist } from '../redux/slices/watchlistSlice';
import { loadWatchHistory, updateWatchHistory } from '../redux/slices/recentlyWatchedSlice';
import { movieService } from '../services/movieService';
import { COLORS } from '../utils/constants';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.auth.theme);
  const activeColors = COLORS[theme];

  // Redux Selectors
  const user = useSelector((state) => state.auth.user);
  const { categories, selectedCategoryId, trending, popular, recommended, movies } = useSelector((state) => state.movies);
  const watchlistItems = useSelector((state) => state.watchlist.items);
  const watchHistory = useSelector((state) => state.recentlyWatched.items);

  // Local state
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filteredMovies, setFilteredMovies] = useState([]);

  // Shimmer skeleton shared value
  const shimmerOpacity = useSharedValue(0.3);

  // Sync state & load lists
  useEffect(() => {
    dispatch(loadWatchlist());
    dispatch(loadWatchHistory());
    loadHomeData();

    // Start shimmer animation
    shimmerOpacity.value = withRepeat(
      withTiming(0.7, { duration: 800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  // Filter movies when selected genre updates
  useEffect(() => {
    filterMoviesByGenre();
  }, [selectedCategoryId]);

  const loadHomeData = async () => {
    setLoading(true);
    // Simulate API fetch delay
    setTimeout(() => {
      // Setup a dummy continue watching list if empty, to look premium!
      if (watchHistory.length === 0 && movies.length > 0) {
        dispatch(updateWatchHistory({ movie: movies[0], progress: 0.45, timestamp: '1h 05m' }));
        dispatch(updateWatchHistory({ movie: movies[5], progress: 0.72, timestamp: '42m' }));
      }
      setLoading(false);
      setRefreshing(false);
    }, 1500);
  };

  const filterMoviesByGenre = async () => {
    const activeCategory = categories.find(c => c.id === selectedCategoryId);
    if (!activeCategory) return;
    
    const results = await movieService.getMoviesByGenre(activeCategory.name);
    setFilteredMovies(results);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadHomeData();
  };

  const handleSelectCategory = (id) => {
    dispatch(selectCategory(id));
  };

  const handleMoviePress = (movie) => {
    dispatch(setActiveMovie(movie));
    navigation.navigate('Details');
  };

  const handlePlayPress = (movie) => {
    dispatch(setActiveMovie(movie));
    navigation.navigate('Watch');
  };

  const handleToggleWatchlist = (movie) => {
    dispatch(toggleWatchlist(movie));
  };

  // Skeleton animated styles
  const skeletonStyle = useAnimatedStyle(() => {
    return {
      opacity: shimmerOpacity.value,
    };
  });

  const renderSkeletons = () => (
    <View style={styles.skeletonContainer}>
      <Animated.View style={[styles.skeletonBanner, skeletonStyle, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }]} />
      <View style={styles.skeletonTabs}>
        {[1, 2, 3, 4].map((i) => (
          <Animated.View key={i} style={[styles.skeletonTab, skeletonStyle, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }]} />
        ))}
      </View>
      <View style={styles.skeletonRowHeader}>
        <Animated.View style={[styles.skeletonText, skeletonStyle, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }]} />
      </View>
      <View style={styles.skeletonCardsRow}>
        {[1, 2, 3].map((i) => (
          <Animated.View key={i} style={[styles.skeletonCard, skeletonStyle, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }]} />
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: activeColors.background }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={activeColors.background} />
      
      {/* Brand Header */}
      <View style={[styles.header, { borderBottomColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.05)' }]}>
        <Text style={[styles.logoText, { color: '#FFFFFF', textShadowColor: activeColors.primary, textShadowRadius: 8 }]}>
          MOVIQUE
        </Text>
        
        <View style={styles.headerActions}>
          <Pressable
            onPress={() => navigation.navigate('Search')}
            style={({ pressed }) => [
              styles.headerBtn,
              {
                backgroundColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
                borderColor: activeColors.surfaceBorder,
                opacity: pressed ? 0.85 : 1
              }
            ]}
          >
            <Ionicons name="search" size={18} color={activeColors.text} />
          </Pressable>

          {user && (
            <Pressable
              onPress={() => navigation.navigate('Profile')}
              style={({ pressed }) => [
                styles.avatarBtn,
                { opacity: pressed ? 0.85 : 1 }
              ]}
            >
              <Image source={{ uri: user.avatar }} style={[styles.headerAvatar, { borderColor: activeColors.primary }]} />
            </Pressable>
          )}
        </View>
      </View>

      {loading ? (
        renderSkeletons()
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={activeColors.primary}
              colors={[activeColors.primary]}
            />
          }
        >
          {/* Banner Slider */}
          <BannerSlider
            movies={trending.slice(0, 5)}
            onPressMovie={handleMoviePress}
            onToggleWatchlist={handleToggleWatchlist}
            watchlistIds={watchlistItems.map(w => w.id)}
            theme={theme}
          />

          {/* Continue Watching Section */}
          {watchHistory.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Continue Watching</Text>
              {watchHistory.slice(0, 2).map((item) => (
                <ContinueWatchingCard
                  key={item.id}
                  movie={item}
                  onPress={() => handleMoviePress(item)}
                  onPlayPress={() => handlePlayPress(item)}
                  theme={theme}
                />
              ))}
            </View>
          )}

          {/* Categories / Genre Tabs */}
          <View style={styles.categoryContainer}>
            <Text style={[styles.sectionTitle, { color: activeColors.text, paddingLeft: 20 }]}>Explore Genres</Text>
            <CategoryTabs
              categories={categories}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={handleSelectCategory}
              theme={theme}
            />

            {/* Filtered Genre Movies Carousel */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselContent}
            >
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onPress={() => handleMoviePress(movie)}
                  theme={theme}
                />
              ))}
            </ScrollView>
          </View>

          {/* Trending Section */}
          <View style={[styles.section, { marginBottom: 10 }]}>
            <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Top Charts</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.trendingContent}
            >
              {trending.map((movie, index) => (
                <TrendingCard
                  key={movie.id}
                  movie={movie}
                  rank={index + 1}
                  onPress={() => handleMoviePress(movie)}
                  theme={theme}
                />
              ))}
            </ScrollView>
          </View>

          {/* Popular Section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Popular Releases</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselContent}
            >
              {popular.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onPress={() => handleMoviePress(movie)}
                  theme={theme}
                />
              ))}
            </ScrollView>
          </View>

          {/* Recommended Section */}
          <View style={[styles.section, { paddingBottom: 110 }]}>
            <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Recommended For You</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselContent}
            >
              {recommended.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onPress={() => handleMoviePress(movie)}
                  theme={theme}
                />
              ))}
            </ScrollView>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 0.5,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 4,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica Neue' : 'sans-serif-condensed',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarBtn: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    paddingHorizontal: 20,
    letterSpacing: 0.5,
  },
  categoryContainer: {
    marginTop: 20,
  },
  carouselContent: {
    paddingLeft: 20,
    paddingRight: 4,
    paddingBottom: 4,
  },
  trendingContent: {
    paddingLeft: 10,
    paddingRight: 4,
    paddingBottom: 4,
  },
  // Skeleton Styles
  skeletonContainer: {
    flex: 1,
    paddingTop: 10,
  },
  skeletonBanner: {
    height: 380,
    width: '100%',
  },
  skeletonTabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  skeletonTab: {
    width: 80,
    height: 36,
    borderRadius: 14,
    marginRight: 10,
  },
  skeletonRowHeader: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  skeletonText: {
    width: 150,
    height: 20,
    borderRadius: 4,
  },
  skeletonCardsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 16,
  },
  skeletonCard: {
    width: 140,
    height: 210,
    borderRadius: 20,
    marginRight: 16,
  },
});
