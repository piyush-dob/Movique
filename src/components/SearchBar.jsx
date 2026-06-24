import React from 'react';
import { StyleSheet, TextInput, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/constants';

export default function SearchBar({ value, onChangeText, onClear, theme = 'dark', placeholder = 'Search movies, cast, genres...' }) {
  const activeColors = COLORS[theme];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
          borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
        },
      ]}
    >
      <Ionicons name="search-outline" size={20} color={activeColors.textSecondary} style={styles.searchIcon} />
      
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={activeColors.textMuted}
        style={[styles.input, { color: activeColors.text }]}
        returnKeyType="search"
        autoCorrect={false}
      />

      {value ? (
        <Pressable onPress={onClear} style={styles.clearBtn}>
          <Ionicons name="close-circle" size={18} color={activeColors.textSecondary} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    marginHorizontal: 20,
    marginVertical: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    height: '100%',
    padding: 0, // Reset default padding
  },
  clearBtn: {
    padding: 4,
  },
});
