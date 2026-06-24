import React from 'react';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/constants';

export default function ContinueWatchingCard({ movie, onPress, onPlayPress, theme = 'dark' }) {
  const activeColors = COLORS[theme];
  const progressPercent = Math.round((movie.progress || 0) * 100);

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={[styles.card, { backgroundColor: theme === 'dark' ? '#13111C' : '#FFFFFF', borderColor: activeColors.surfaceBorder }]}>
        {/* Poster Image Container */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: movie.poster }} style={styles.image} resizeMode="cover" />
          {/* Circular Play Button Overlay */}
          <Pressable onPress={onPlayPress} style={[styles.playOverlay, { backgroundColor: activeColors.primary }]}>
            <Ionicons name="play" size={14} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* Details Container */}
        <View style={styles.detailsContainer}>
          <Text style={[styles.title, { color: activeColors.text }]} numberOfLines={1}>
            {movie.title}
          </Text>
          <Text style={[styles.subtitle, { color: activeColors.textSecondary }]} numberOfLines={1}>
            {movie.genres.join(' • ')}
          </Text>
          
          {/* Progress Section */}
          <View style={styles.progressSection}>
            <View style={styles.progressRow}>
              <Text style={[styles.progressText, { color: activeColors.textMuted }]}>
                {progressPercent}% completed
              </Text>
            </View>
            {/* Progress Bar Backing */}
            <View style={[styles.progressBarBacking, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }]}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${progressPercent}%`,
                    backgroundColor: activeColors.primary,
                  },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Info Icon Button */}
        <Pressable onPress={onPress} style={styles.infoBtn}>
          <Ionicons name="information-circle-outline" size={20} color={activeColors.textSecondary} />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginBottom: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 10,
    position: 'relative',
  },
  imageContainer: {
    width: 70,
    height: 90,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    position: 'absolute',
    alignSelf: 'center',
    top: '50%',
    left: '50%',
    marginTop: -15, // center play button vertically
    marginLeft: -15, // center play button horizontally
    width: 30,
    height: 30,
    borderRadius: 15,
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
    paddingRight: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 11,
    marginBottom: 10,
  },
  progressSection: {
    width: '100%',
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  progressText: {
    fontSize: 10,
    fontWeight: '500',
  },
  progressBarBacking: {
    height: 4,
    borderRadius: 2,
    width: '100%',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  infoBtn: {
    padding: 6,
    position: 'absolute',
    top: 10,
    right: 10,
  },
});
