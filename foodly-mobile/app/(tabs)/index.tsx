/**
 * Home Screen - Food Journal Feed
 * Exact replica of Swift HomeView.swift
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Swipeable } from 'react-native-gesture-handler';
import { FoodEntry } from '@/types/models';
import { mockUser } from '@/types/models';
import { startOfDay } from '@/utils/korean';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import FoodEntryCard from '@/components/FoodEntryCard';
import DateHeader from '@/components/DateHeader';
import apiService from '@/services/api';

export default function HomeScreen() {
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const colorScheme = useColorScheme();

  // Group entries by date (matches Swift groupedEntries)
  const groupedEntries = React.useMemo(() => {
    const groups: Record<string, FoodEntry[]> = {};
    entries.forEach((entry) => {
      const dateKey = startOfDay(entry.timestamp).toISOString();
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(entry);
    });
    return groups;
  }, [entries]);

  // Sort dates descending (matches Swift sortedDates)
  const sortedDates = React.useMemo(() => {
    return Object.keys(groupedEntries).sort((a, b) =>
      new Date(b).getTime() - new Date(a).getTime()
    );
  }, [groupedEntries]);

  // Load entries on mount
  useEffect(() => {
    loadEntries();
  }, []);

  // Show error alert
  useEffect(() => {
    if (errorMessage) {
      Alert.alert('오류', errorMessage, [
        { text: '확인', onPress: () => setErrorMessage(null) },
      ]);
    }
  }, [errorMessage]);

  const loadEntries = async () => {
    setIsLoading(true);
    try {
      const data = await apiService.getEntries(mockUser.id);
      setEntries(data);
    } catch (error: any) {
      setErrorMessage(error.message || '알 수 없는 오류가 발생했습니다');
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getEntries(mockUser.id);
      setEntries(data);
    } catch (error: any) {
      setErrorMessage(error.message || '알 수 없는 오류가 발생했습니다');
    } finally {
      setRefreshing(false);
    }
  }, []);

  const deleteEntry = async (entry: FoodEntry) => {
    Alert.alert(
      '삭제 확인',
      '이 음식 기록을 삭제하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '삭제',
          style: 'destructive',
          onPress: async () => {
            try {
              // Haptic feedback
              await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

              // Call delete API
              await apiService.deleteEntry(entry.id);

              // Remove from local array
              setEntries((prev) => prev.filter((e) => e.id !== entry.id));
            } catch (error: any) {
              setErrorMessage(error.message || '삭제 중 오류가 발생했습니다');
            }
          },
        },
      ]
    );
  };

  // Render swipe action for delete
  const renderRightActions = (entry: FoodEntry) => {
    return (
      <TouchableOpacity
        style={styles.deleteAction}
        onPress={() => deleteEntry(entry)}
      >
        <Ionicons name="trash" size={24} color="white" />
        <Text style={styles.deleteText}>삭제</Text>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: '푸들리',
          headerLargeTitle: true,
          headerRight: () => (
            <TouchableOpacity onPress={loadEntries}>
              <Ionicons
                name="refresh"
                size={22}
                color={Colors[colorScheme ?? 'light'].tint}
              />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
        {entries.length === 0 && !isLoading ? (
          // Empty state
          <View style={styles.emptyState}>
            <Ionicons
              name="image-outline"
              size={60}
              color={Colors[colorScheme ?? 'light'].gray}
            />
            <Text style={[styles.emptyTitle, { color: Colors[colorScheme ?? 'light'].text }]}>
              아직 기록이 없습니다
            </Text>
            <Text style={[styles.emptySubtitle, { color: Colors[colorScheme ?? 'light'].secondary }]}>
              + 버튼을 눌러 첫 식사를 기록해보세요
            </Text>
          </View>
        ) : (
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor={Colors[colorScheme ?? 'light'].tint}
              />
            }
          >
            {sortedDates.map((dateKey) => (
              <View key={dateKey} style={styles.dateGroup}>
                <DateHeader date={new Date(dateKey)} />

                {groupedEntries[dateKey].map((entry) => (
                  <Swipeable
                    key={entry.id}
                    renderRightActions={() => renderRightActions(entry)}
                    overshootRight={false}
                  >
                    <View style={styles.entryContainer}>
                      <FoodEntryCard entry={entry} />
                    </View>
                  </Swipeable>
                ))}
              </View>
            ))}
          </ScrollView>
        )}

        {isLoading && !refreshing && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].tint} />
            <Text style={[styles.loadingText, { color: Colors[colorScheme ?? 'light'].text }]}>
              로딩 중...
            </Text>
          </View>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 20,
  },
  dateGroup: {
    marginBottom: 20,
  },
  entryContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  deleteAction: {
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    marginRight: 16,
    borderRadius: 12,
  },
  deleteText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: 'center',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 17,
    fontWeight: '600',
  },
});
