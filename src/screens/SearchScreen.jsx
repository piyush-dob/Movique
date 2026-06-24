import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, FlatList, Pressable, ActivityIndicator, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { searchService } from '../services/searchService';
import { addRecentSearch, clearRecentSearches, setRecentSearches } from '../redux/slices/moviesSlice';
import { COLORS } from '../utils/constants';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 56) / 2; // Two column grid with spacing

export default function SearchScreen({ navigation }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.auth.theme);
  const activeColors = COLORS[theme];

  // Redux Selectors
  const { categories, recentSearches } = useSelector((state) => state.movies);

  // Local state
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadRecentSearches();
    performSearch('', 'All');
  }, []);

  const loadRecentSearches = async () => {
    const list = await searchService.getRecentSearches();
    dispatch(setRecentSearches(list));
  };

  const performSearch = async (searchQuery, genre) => {
    setLoading(true);
    const filter = genre === 'All' ? null : genre;
    const items = await searchService.searchMovies(searchQuery, filter);
    setResults(items);
    setLoading(false);
  };

  const handleQueryChange = (text) => {
    setQuery(text);
    performSearch(text, selectedGenre);
  };

  const handleClearQuery = () => {
    setQuery('');
    performSearch('', selectedGenre);
  };

  const handleSelectGenre = (genreName) => {
    const nextGenre = selectedGenre === genreName ? 'All' : genreName;
    setSelectedGenre(nextGenre);
    performSearch(query, nextGenre);
  };

  const handleSelectRecentSearch = (term) => {
    setQuery(term);
    performSearch(term, selectedGenre);
  };

  const handleClearHistory = async () => {
    await searchService.clearRecentSearches();
    dispatch(clearRecentSearches());
  };

  const handleMoviePress = (movie) => {
    // Add to search history on movie click
    if (query.trim()) {
      searchService.saveRecentSearch(query);
      dispatch(addRecentSearch(query));
    }
    navigation.navigate('Details');
  };

  const renderRecentSearches = () => {
    if (recentSearches.length === 0) return null;
    return (
      <View style={styles.recentContainer}>
        <View style={styles.recentHeader}>
          <Text style={[styles.recentTitle, { color: activeColors.text }]}>Recent Searches</Text>
          <Pressable onPress={handleClearHistory}>
            <Text style={[styles.clearAllText, { color: activeColors.primary }]}>Clear All</Text>
          </Pressable>
        </View>
        <View style={styles.recentItems}>
          {recentSearches.map((item, index) => (
            <Pressable
              key={index}
              onPress={() => handleSelectRecentSearch(item)}
              style={({ pressed }) => [
                styles.recentPill,
                {
                  backgroundColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
                  borderColor: activeColors.surfaceBorder,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Ionicons name="time-outline" size={14} color={activeColors.textSecondary} style={{ marginRight: 6 }} />
              <Text style={[styles.recentText, { color: activeColors.textSecondary }]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    );
  };

  const renderGenreFilters = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.filterScroll}
    >
      <Pressable
        onPress={() => handleSelectGenre('All')}
        style={[
          styles.filterPill,
          {
            backgroundColor: selectedGenre === 'All' ? activeColors.primary : 'transparent',
            borderColor: selectedGenre === 'All' ? activeColors.primary : activeColors.surfaceBorder,
          },
        ]}
      >
        <Text style={[styles.filterText, { color: selectedGenre === 'All' ? '#FFFFFF' : activeColors.textSecondary }]}>All</Text>
      </Pressable>
      {categories.slice(2).map((cat) => {
        const isSelected = selectedGenre === cat.name;
        return (
          <Pressable
            key={cat.id}
            onPress={() => handleSelectGenre(cat.name)}
            style={[
              styles.filterPill,
              {
                backgroundColor: isSelected ? activeColors.primary : 'transparent',
                borderColor: isSelected ? activeColors.primary : activeColors.surfaceBorder,
              },
            ]}
          >
            <Text style={[styles.filterText, { color: isSelected ? '#FFFFFF' : activeColors.textSecondary }]}>{cat.name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: activeColors.background }]}>
      {/* Header Search Field */}
      <SearchBar
        value={query}
        onChangeText={handleQueryChange}
        onClear={handleClearQuery}
        theme={theme}
      />

      {/* Genre Filter Row */}
      <View style={styles.filterSection}>
        {renderGenreFilters()}
      </View>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={activeColors.primary} />
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.gridContainer}
          columnWrapperStyle={styles.gridRow}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={!query ? renderRecentSearches() : null}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="search" size={48} color={activeColors.textMuted} />
              <Text style={[styles.emptyText, { color: activeColors.textSecondary }]}>No movies found</Text>
              <Text style={[styles.emptySubtext, { color: activeColors.textMuted }]}>Try searching for a different title or genre.</Text>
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
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  filterSection: {
    marginBottom: 8,
  },
  filterScroll: {
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    marginRight: 8,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '600',
  },
  gridContainer: {
    paddingHorizontal: 20,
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
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 13,
    marginTop: 6,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  recentContainer: {
    marginBottom: 20,
    marginTop: 10,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  recentTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  clearAllText: {
    fontSize: 13,
    fontWeight: '600',
  },
  recentItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  recentPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  recentText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
