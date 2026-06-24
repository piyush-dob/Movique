import React from 'react';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/constants';
import { formatRating } from '../utils/helpers';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function MovieCard({ movie, onPress, width = 140, height = 210, theme = 'dark', showRating = true }) {
  const activeColors = COLORS[theme];
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.container, animatedStyle, { width, height }]}
    >
      <View style={[styles.cardBorder, { borderColor: activeColors.surfaceBorder }]}>
        <Image source={{ uri: movie.poster }} style={styles.image} resizeMode="cover" />
        
        {/* Glassmorphic Gradient Overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(7, 5, 15, 0.4)', 'rgba(7, 5, 15, 0.95)']}
          style={styles.gradient}
        />

        {/* Top Badges (e.g. Rating) */}
        {showRating && (
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color="#F59E0B" />
            <Text style={styles.ratingText}>{formatRating(movie.rating)}</Text>
          </View>
        )}

        {/* Bottom Details */}
        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {movie.title}
          </Text>
          <Text style={styles.genreText} numberOfLines={1}>
            {movie.genres.join(' • ')}
          </Text>
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 16,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardBorder: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  ratingBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(7, 5, 15, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  infoContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  genreText: {
    color: '#9CA3AF',
    fontSize: 10,
    marginTop: 2,
  },
});
