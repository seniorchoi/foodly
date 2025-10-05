/**
 * FoodEntryCard component
 * Exact replica of Swift FoodEntryCard.swift UI
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FoodEntry } from '@/types/models';
import { formatKoreanTime, formatKoreanNumber, formatKoreanDecimal } from '@/utils/korean';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import RemoteImage from './RemoteImage';

interface FoodEntryCardProps {
  entry: FoodEntry;
}

export default function FoodEntryCard({ entry }: FoodEntryCardProps) {
  const colorScheme = useColorScheme();

  return (
    <View style={styles.container}>
      {/* Image with overlay */}
      <View style={styles.imageContainer}>
        <RemoteImage uri={entry.imageUrl} aspectRatio={4 / 3} style={styles.image} />

        {/* Gradient overlay with nutrition info */}
        <LinearGradient
          colors={['transparent', 'rgba(0, 0, 0, 0.7)']} // Matches Swift: .clear to .black.opacity(0.7)
          style={styles.overlay}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        >
          <View style={styles.overlayContent}>
            {/* Left side: Food name and calories */}
            <View style={styles.leftInfo}>
              <Text style={styles.foodName}>{entry.foodNameKr}</Text>
              <Text style={styles.calories}>
                {formatKoreanNumber(entry.calories)} kcal
              </Text>
            </View>

            {/* Spacer */}
            <View style={{ flex: 1 }} />

            {/* Right side: Macros */}
            <View style={styles.macros}>
              <MacroText label="단백질" value={entry.protein} />
              <MacroText label="탄수화물" value={entry.carbs} />
              <MacroText label="지방" value={entry.fats} />
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Timestamp */}
      <Text style={[styles.timestamp, { color: Colors[colorScheme ?? 'light'].secondary }]}>
        {formatKoreanTime(entry.timestamp)}
      </Text>
    </View>
  );
}

// Macro text component (matches Swift macroText function)
function MacroText({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.macroRow}>
      <Text style={styles.macroLabel}>{label}</Text>
      <Text style={styles.macroValue}>{formatKoreanDecimal(value, 1)}g</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // No margin here, spacing handled by parent
  },
  imageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    borderRadius: 12,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 60, // Gradient fade distance
  },
  overlayContent: {
    flexDirection: 'row',
    padding: 16,
  },
  leftInfo: {
    gap: 4,
  },
  foodName: {
    fontSize: 17, // Headline in iOS
    fontWeight: '600',
    color: '#FFFFFF',
  },
  calories: {
    fontSize: 20, // Title3 in iOS
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  macros: {
    gap: 4,
    alignItems: 'flex-end',
  },
  macroRow: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  macroLabel: {
    fontSize: 12, // Caption in iOS
    color: 'rgba(255, 255, 255, 0.8)',
  },
  macroValue: {
    fontSize: 12, // Caption in iOS
    fontWeight: '600',
    color: '#FFFFFF',
  },
  timestamp: {
    fontSize: 12, // Caption
    marginTop: 8,
    marginHorizontal: 4,
  },
});
