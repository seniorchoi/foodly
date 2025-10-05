/**
 * DateHeader component
 * Displays Korean date format for grouping entries
 */

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { formatKoreanDate } from '@/utils/korean';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

interface DateHeaderProps {
  date: Date | string;
}

export default function DateHeader({ date }: DateHeaderProps) {
  const colorScheme = useColorScheme();

  return (
    <Text style={[styles.dateHeader, { color: Colors[colorScheme ?? 'light'].text }]}>
      {formatKoreanDate(date)}
    </Text>
  );
}

const styles = StyleSheet.create({
  dateHeader: {
    fontSize: 17, // Headline in iOS
    fontWeight: '600',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
});
