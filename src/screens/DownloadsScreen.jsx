import React, { useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, Image, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons, Feather } from '@expo/vector-icons';
import { loadDownloads, removeDownload } from '../redux/slices/downloadsSlice';
import { setActiveMovie } from '../redux/slices/moviesSlice';
import { COLORS } from '../utils/constants';
import { formatSize } from '../utils/helpers';

export default function DownloadsScreen({ navigation }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.auth.theme);
  const activeColors = COLORS[theme];
  const downloadedMovies = useSelector((state) => state.downloads.items);

  useEffect(() => {
    dispatch(loadDownloads());
  }, []);

  const handleMoviePress = (movie) => {
    dispatch(setActiveMovie(movie));
    navigation.navigate('Details');
  };

  const handlePlayMovie = (movie) => {
    dispatch(setActiveMovie(movie));
    navigation.navigate('Watch');
  };

  const handleDeleteDownload = (movieId) => {
    dispatch(removeDownload(movieId));
  };

  const renderItem = ({ item }) => {
    return (
      <View style={[styles.downloadCard, { backgroundColor: theme === 'dark' ? '#13111C' : '#FFFFFF', borderColor: activeColors.surfaceBorder }]}>
        {/* Left Side: Thumbnail with Play trigger */}
        <Pressable onPress={() => handleMoviePress(item)} style={styles.thumbnailContainer}>
          <Image source={{ uri: item.poster }} style={styles.thumbnail} />
          <Pressable onPress={() => handlePlayMovie(item)} style={[styles.playOverlay, { backgroundColor: activeColors.primary }]}>
            <Ionicons name="play" size={14} color="#FFFFFF" />
          </Pressable>
        </Pressable>

        {/* Center: Title & Info */}
        <View style={styles.detailsContainer}>
          <Text style={[styles.title, { color: activeColors.text }]} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={[styles.genreText, { color: activeColors.textSecondary }]} numberOfLines={1}>
            {item.genres.join(' • ')}
          </Text>
          <View style={styles.sizeBadge}>
            <Feather name="hard-drive" size={11} color={activeColors.textMuted} style={{ marginRight: 4 }} />
            <Text style={[styles.sizeText, { color: activeColors.textMuted }]}>
              {formatSize(item.downloadSize)}
            </Text>
          </View>
        </View>

        {/* Right Side: Delete Button */}
        <Pressable onPress={() => handleDeleteDownload(item.id)} style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={20} color={activeColors.error} />
        </Pressable>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: activeColors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: activeColors.text }]}>Offline Downloads</Text>
      </View>

      <FlatList
        data={downloadedMovies}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="download-outline" size={64} color={activeColors.textMuted} />
            <Text style={[styles.emptyTitle, { color: activeColors.text }]}>No offline downloads</Text>
            <Text style={[styles.emptySubtitle, { color: activeColors.textMuted }]}>
              Movies you download will appear here so you can watch them without an internet connection.
            </Text>
            <Pressable
              onPress={() => navigation.navigate('Home')}
              style={[styles.exploreBtn, { backgroundColor: activeColors.primary }]}
            >
              <Text style={styles.exploreBtnText}>Browse Streaming Catalog</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 120,
    flexGrow: 1,
  },
  downloadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
  },
  thumbnailContainer: {
    width: 65,
    height: 85,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    position: 'absolute',
    alignSelf: 'center',
    top: '50%',
    left: '50%',
    marginTop: -14,
    marginLeft: -14,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  detailsContainer: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
    paddingRight: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  genreText: {
    fontSize: 11,
    marginBottom: 8,
  },
  sizeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sizeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  deleteBtn: {
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
  },
  exploreBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  exploreBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
