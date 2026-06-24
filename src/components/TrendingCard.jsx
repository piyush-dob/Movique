import React from 'react';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { COLORS } from '../utils/constants';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function TrendingCard({ movie, rank, onPress, theme = 'dark' }) {
  const activeColors = COLORS[theme];
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.container, animatedStyle]}
    >
      {/* Giant Rank Number in Background */}
      <Text
        style={[
          styles.rankText,
          {
            color: theme === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)',
            textShadowColor: activeColors.primary,
            textShadowRadius: theme === 'dark' ? 1 : 0,
          },
        ]}
      >
        {rank}
      </Text>

      {/* Poster Card Overlaying the Number */}
      <View style={[styles.posterContainer, { borderColor: activeColors.surfaceBorder }]}>
        <Image source={{ uri: movie.poster }} style={styles.image} resizeMode="cover" />
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginRight: 24,
    height: 190,
    width: 140,
    position: 'relative',
  },
  rankText: {
    fontSize: 100,
    fontWeight: '900',
    position: 'absolute',
    left: -20,
    bottom: -15,
    zIndex: 1,
    lineHeight: 100,
  },
  posterContainer: {
    height: '100%',
    width: 110,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginLeft: 30, // Shift poster to the right of the number
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
