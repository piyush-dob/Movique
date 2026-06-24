import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, Pressable, Platform, SafeAreaView, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { toggleWatchlist } from '../redux/slices/watchlistSlice';
import {
  startDownloading,
  setDownloadingProgress,
  finishDownloading,
  saveDownload,
  removeDownload
} from '../redux/slices/downloadsSlice';
import { setActiveMovie } from '../redux/slices/moviesSlice';
import MovieCard from '../components/MovieCard';
import { COLORS, LAYOUT } from '../utils/constants';
import { formatRating, formatDuration } from '../utils/helpers';

export default function DetailsScreen({ navigation }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.auth.theme);
  const activeColors = COLORS[theme];
  const insets = useSafeAreaInsets();

  // Redux Selectors
  const movie = useSelector((state) => state.movies.activeMovie);
  const allMovies = useSelector((state) => state.movies.movies);
  const watchlist = useSelector((state) => state.watchlist.items);
  const downloads = useSelector((state) => state.downloads.items);
  const downloading = useSelector((state) => state.downloads.downloading);

  if (!movie) return null;

  const isWatchlisted = watchlist.some((item) => item.id === movie.id);
  const isDownloaded = downloads.some((item) => item.id === movie.id);
  const downloadProgress = downloading[movie.id];
  const isCurrentlyDownloading = downloadProgress !== undefined;

  // Filter similar movies by matching genres
  const similarMovies = allMovies.filter(
    (m) => m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g))
  );

  const handleToggleWatchlist = () => {
    dispatch(toggleWatchlist(movie));
  };

  const handlePlayPress = () => {
    navigation.navigate('Watch');
  };

  const handleDownloadPress = () => {
    if (isDownloaded) {
      dispatch(removeDownload(movie.id));
      return;
    }

    if (isCurrentlyDownloading) {
      return; // Already downloading
    }

    // Start download simulation
    dispatch(startDownloading({ movieId: movie.id }));

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      if (currentProgress <= 100) {
        dispatch(setDownloadingProgress({ movieId: movie.id, progress: currentProgress }));
      } else {
        clearInterval(interval);
        dispatch(finishDownloading({ movieId: movie.id }));
        dispatch(saveDownload(movie));
      }
    }, 400);
  };

  const handleSimilarMoviePress = (item) => {
    dispatch(setActiveMovie(item));
  };

  const renderDownloadButtonText = () => {
    if (isDownloaded) return 'Downloaded';
    if (isCurrentlyDownloading) return `Downloading ${downloadProgress}%`;
    return 'Download';
  };

  return (
    <View style={[styles.container, { backgroundColor: activeColors.background }]}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <Pressable
        onPress={() => navigation.goBack()}
        style={[styles.backButton, { backgroundColor: 'rgba(7, 5, 15, 0.5)', top: insets.top > 0 ? insets.top + 10 : 24 }]}
      >
        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom > 0 ? insets.bottom + 40 : 40 }]}>
        {/* Poster Header */}
        <View style={styles.headerImageContainer}>
          <Image source={{ uri: movie.banner }} style={styles.headerImage} resizeMode="cover" />
          <LinearGradient
            colors={['rgba(7, 5, 15, 0.3)', 'rgba(7, 5, 15, 0.7)', activeColors.background]}
            style={styles.gradient}
          />
        </View>

        {/* Content Wrapper */}
        <View style={styles.infoWrapper}>
          {/* Genre Badges */}
          <View style={styles.genreContainer}>
            {movie.genres.map((g, i) => (
              <View key={i} style={[styles.genreBadge, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)', borderColor: activeColors.surfaceBorder }]}>
                <Text style={[styles.genreText, { color: activeColors.textSecondary }]}>{g}</Text>
              </View>
            ))}
          </View>

          {/* Title & Metadata */}
          <Text style={[styles.title, { color: activeColors.text }]}>{movie.title}</Text>
          
          <View style={styles.metadataRow}>
            <Text style={[styles.metadataText, { color: activeColors.textMuted }]}>{movie.year}</Text>
            <View style={[styles.dot, { backgroundColor: activeColors.textMuted }]} />
            <Text style={[styles.metadataText, { color: activeColors.textMuted }]}>{movie.ageRating}</Text>
            <View style={[styles.dot, { backgroundColor: activeColors.textMuted }]} />
            <Text style={[styles.metadataText, { color: activeColors.textMuted }]}>{formatDuration(movie.duration)}</Text>
            <View style={[styles.dot, { backgroundColor: activeColors.textMuted }]} />
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color="#F59E0B" style={{ marginRight: 4 }} />
              <Text style={[styles.ratingText, { color: activeColors.text }]}>{formatRating(movie.rating)}</Text>
            </View>
          </View>

          {/* Actions Row */}
          <View style={styles.actionsRow}>
            <Pressable
              onPress={handlePlayPress}
              style={({ pressed }) => [
                styles.playBtn,
                { backgroundColor: activeColors.primary, opacity: pressed ? 0.9 : 1 },
              ]}
            >
              <Ionicons name="play" size={20} color="#FFFFFF" />
              <Text style={styles.playBtnText}>Play Movie</Text>
            </Pressable>

            <Pressable
              onPress={handleToggleWatchlist}
              style={({ pressed }) => [
                styles.iconBtn,
                {
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderColor: activeColors.surfaceBorder,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Ionicons
                name={isWatchlisted ? 'bookmark' : 'bookmark-outline'}
                size={22}
                color={isWatchlisted ? activeColors.primary : '#FFFFFF'}
              />
            </Pressable>

            <Pressable
              onPress={handleDownloadPress}
              style={({ pressed }) => [
                styles.downloadBtn,
                {
                  backgroundColor: isDownloaded ? activeColors.success : 'rgba(255, 255, 255, 0.08)',
                  borderColor: isDownloaded ? activeColors.success : activeColors.surfaceBorder,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Ionicons
                name={
                  isDownloaded
                    ? 'checkmark'
                    : isCurrentlyDownloading
                    ? 'sync-outline'
                    : 'download-outline'
                }
                size={18}
                color="#FFFFFF"
                style={isCurrentlyDownloading ? styles.rotatingIcon : null}
              />
              <Text style={styles.downloadText}>{renderDownloadButtonText()}</Text>
            </Pressable>
          </View>

          {/* Synopsis Description */}
          <Text style={[styles.descTitle, { color: activeColors.text }]}>Storyline</Text>
          <Text style={[styles.desc, { color: activeColors.textSecondary }]}>{movie.description}</Text>

          {/* Cast Members */}
          <Text style={[styles.descTitle, { color: activeColors.text, marginTop: 24 }]}>Cast & Crew</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.castScroll}>
            {movie.cast.map((c, i) => (
              <View key={i} style={styles.castItem}>
                <Image source={{ uri: c.avatar }} style={styles.castAvatar} />
                <Text style={[styles.castName, { color: activeColors.text }]} numberOfLines={1}>
                  {c.name}
                </Text>
                <Text style={[styles.castRole, { color: activeColors.textMuted }]} numberOfLines={1}>
                  {c.role}
                </Text>
              </View>
            ))}
          </ScrollView>

          {/* Similar Movies */}
          {similarMovies.length > 0 && (
            <View style={styles.similarSection}>
              <Text style={[styles.descTitle, { color: activeColors.text, marginBottom: 16 }]}>More Like This</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.similarScroll}>
                {similarMovies.map((item) => (
                  <MovieCard
                    key={item.id}
                    movie={item}
                    onPress={() => handleSimilarMoviePress(item)}
                    theme={theme}
                  />
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 54 : 34,
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerImageContainer: {
    height: LAYOUT.window.height * 0.45,
    width: '100%',
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  infoWrapper: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  genreBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 6,
  },
  genreText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
    lineHeight: 32,
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  metadataText: {
    fontSize: 13,
    fontWeight: '500',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  playBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 14,
    flex: 2,
    marginRight: 10,
  },
  playBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  iconBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    flex: 3,
    paddingHorizontal: 12,
  },
  downloadText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  descTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  desc: {
    fontSize: 13,
    lineHeight: 20,
  },
  castScroll: {
    paddingVertical: 10,
  },
  castItem: {
    alignItems: 'center',
    width: 70,
    marginRight: 18,
  },
  castAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 6,
  },
  castName: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    width: '100%',
  },
  castRole: {
    fontSize: 9,
    textAlign: 'center',
    width: '100%',
    marginTop: 2,
  },
  similarSection: {
    marginTop: 24,
  },
  similarScroll: {
    paddingBottom: 20,
  },
});
