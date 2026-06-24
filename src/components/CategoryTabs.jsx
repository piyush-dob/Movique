import React from 'react';
import { StyleSheet, Text, ScrollView, Pressable, View } from 'react-native';
import { COLORS } from '../utils/constants';

export default function CategoryTabs({ categories = [], selectedCategoryId, onSelectCategory, theme = 'dark' }) {
  const activeColors = COLORS[theme];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((category) => {
        const isSelected = category.id === selectedCategoryId;
        return (
          <Pressable
            key={category.id}
            onPress={() => onSelectCategory(category.id)}
            style={({ pressed }) => [
              styles.tab,
              {
                backgroundColor: isSelected
                  ? activeColors.primary
                  : theme === 'dark'
                  ? 'rgba(255, 255, 255, 0.05)'
                  : 'rgba(0, 0, 0, 0.04)',
                borderColor: isSelected
                  ? activeColors.primary
                  : theme === 'dark'
                  ? 'rgba(255, 255, 255, 0.08)'
                  : 'rgba(0, 0, 0, 0.08)',
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            {isSelected && <View style={[styles.glow, { backgroundColor: activeColors.primary }]} />}
            <Text
              style={[
                styles.tabText,
                {
                  color: isSelected
                    ? '#FFFFFF'
                    : theme === 'dark'
                    ? '#9CA3AF'
                    : '#4B5563',
                  fontWeight: isSelected ? 'bold' : '500',
                },
              ]}
            >
              {category.name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
    marginRight: 10,
    borderWidth: 1,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabText: {
    fontSize: 13,
  },
  glow: {
    position: 'absolute',
    ...StyleSheet.absoluteFillObject,
    opacity: 0.15,
    borderRadius: 14,
  },
});
