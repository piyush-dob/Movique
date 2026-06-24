import React, { useRef, useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, Dimensions, FlatList, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/constants';

const { width } = Dimensions.get('window');
const BANNER_HEIGHT = 440;

export default function BannerSlider({ movies = [], onPressMovie, onToggleWatchlist, watchlistIds = [], theme = 'dark' }) {
  const activeColors = COLORS[theme];
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  // Auto-scroll hero banner every 3 seconds
  useEffect(() => {
    if (movies.length === 0) return;
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % movies.length;
      setActiveIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 3000);

    return () => clearInterval(interval);
  }, [activeIndex, movies]);

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / width);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  const renderItem = ({ item }) => {
    const isAddedToWatchlist = watchlistIds.some(id => id === item.id);

    return (
      <View style={styles.slideContainer}>
        {/* Banner Image */}
        <Image source={{ uri: item.banner }} style={styles.bannerImage} resizeMode="cover" />

        {/* Cinematic Gradient Overlays */}
        <LinearGradient
          colors={['rgba(7, 5, 15, 0.6)', 'transparent', 'rgba(7, 5, 15, 0.98)']}
          style={styles.gradient}
        />

        {/* Content Container */}
        <View style={styles.contentContainer}>
          {/* Tag Badges */}
          <View style={styles.badgeRow}>
            {item.genres.slice(0, 2).map((genre, index) => (
              <View key={index} style={[styles.badge, { backgroundColor: 'rgba(255, 255, 255, 0.12)' }]}>
                <Text style={styles.badgeText}>{genre}</Text>
              </View>
            ))}
            <View style={[styles.badge, { backgroundColor: 'rgba(245, 158, 11, 0.25)', borderColor: '#F59E0B', borderWidth: 0.5 }]}>
              <Text style={[styles.badgeText, { color: '#F59E0B' }]}>★ {item.rating}</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.titleText} numberOfLines={2}>
            {item.title}
          </Text>

          {/* Description Snippet */}
          <Text style={styles.descText} numberOfLines={2}>
            {item.description}
          </Text>

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            {/* Play Button - Neon Purple */}
            <Pressable
              style={({ pressed }) => [
                styles.playBtn,
                { backgroundColor: activeColors.primary, opacity: pressed ? 0.9 : 1 }
              ]}
              onPress={() => onPressMovie(item, true)}
            >
              <Ionicons name="play" size={18} color="#FFFFFF" />
              <Text style={styles.playBtnText}>Watch Now</Text>
            </Pressable>

            {/* Watchlist Button - Glassmorphism */}
            <Pressable
              style={({ pressed }) => [
                styles.listBtn,
                {
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderColor: 'rgba(255, 255, 255, 0.15)',
                  opacity: pressed ? 0.8 : 1
                }
              ]}
              onPress={() => onToggleWatchlist(item)}
            >
              <Ionicons
                name={isAddedToWatchlist ? 'checkmark-circle' : 'add-circle-outline'}
                size={20}
                color={isAddedToWatchlist ? activeColors.primary : '#FFFFFF'}
              />
              <Text style={[styles.listBtnText, isAddedToWatchlist && { color: activeColors.primary }]}>
                {isAddedToWatchlist ? 'In List' : 'My List'}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={movies}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        snapToInterval={width}
        decelerationRate="fast"
      />

      {/* Slide Indicators */}
      <View style={styles.indicatorContainer}>
        {movies.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicatorDot,
              {
                backgroundColor: index === activeIndex ? activeColors.primary : 'rgba(255, 255, 255, 0.3)',
                width: index === activeIndex ? 18 : 6,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: BANNER_HEIGHT,
    position: 'relative',
  },
  slideContainer: {
    width,
    height: BANNER_HEIGHT,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  contentContainer: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  descText: {
    color: '#D1D5DB',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 16,
    paddingHorizontal: 20,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  playBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    marginRight: 12,
    flex: 1,
    maxWidth: 160,
  },
  playBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  listBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    flex: 1,
    maxWidth: 140,
  },
  listBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 8,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicatorDot: {
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
  },
});
