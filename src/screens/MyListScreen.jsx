import React, { useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import MovieCard from '../components/MovieCard';
import { loadWatchlist } from '../redux/slices/watchlistSlice';
import { setActiveMovie } from '../redux/slices/moviesSlice';
import { COLORS } from '../utils/constants';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 56) / 2;

export default function MyListScreen({ navigation }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.auth.theme);
  const activeColors = COLORS[theme];
  const watchlist = useSelector((state) => state.watchlist.items);

  useEffect(() => {
    dispatch(loadWatchlist());
  }, []);

  const handleMoviePress = (movie) => {
    dispatch(setActiveMovie(movie));
    navigation.navigate('Details');
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: activeColors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: activeColors.text }]}>My Watchlist</Text>
      </View>

      <FlatList
        data={watchlist}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.gridRow}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="bookmark-outline" size={64} color={activeColors.textMuted} />
            <Text style={[styles.emptyTitle, { color: activeColors.text }]}>Your list is empty</Text>
            <Text style={[styles.emptySubtitle, { color: activeColors.textMuted }]}>
              Bookmark movies you want to watch later and they'll show up here.
            </Text>
            <Pressable
              onPress={() => navigation.navigate('Home')}
              style={[styles.exploreBtn, { backgroundColor: activeColors.primary }]}
            >
              <Text style={styles.exploreBtnText}>Discover Movies</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardContainer}>
            <MovieCard
              movie={item}
              onPress={() => handleMoviePress(item)}
              width={COLUMN_WIDTH}
              height={COLUMN_WIDTH * 1.5}
              theme={theme}
            />
          </View>
        )}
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
  gridContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 120,
    flexGrow: 1,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardContainer: {
    width: COLUMN_WIDTH,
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
