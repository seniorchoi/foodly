/**
 * Settings Screen
 * Exact replica of Swift SettingsView.swift
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { mockUser } from '@/types/models';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function SettingsScreen() {
  const [showClearCacheAlert, setShowClearCacheAlert] = useState(false);
  const [cacheCleared, setCacheCleared] = useState(false);
  const colorScheme = useColorScheme();

  // Show cache cleared alert
  useEffect(() => {
    if (cacheCleared) {
      Alert.alert('완료', '캐시가 삭제되었습니다', [
        { text: '확인', onPress: () => setCacheCleared(false) },
      ]);
    }
  }, [cacheCleared]);

  const clearCache = async () => {
    Alert.alert(
      '캐시 삭제',
      '이미지 캐시를 삭제하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '삭제',
          style: 'destructive',
          onPress: async () => {
            // Clear image cache
            await Image.clearDiskCache();
            await Image.clearMemoryCache();

            // Haptic feedback
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            setCacheCleared(true);
          },
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      '로그아웃',
      '정말 로그아웃 하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '로그아웃',
          style: 'destructive',
          onPress: () => {
            // TODO: Implement logout logic
            console.log('Logout pressed');
          },
        },
      ]
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: '설정',
          headerLargeTitle: true,
        }}
      />

      <ScrollView
        style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}
      >
        {/* User Profile Section */}
        <View style={[styles.section, { backgroundColor: Colors[colorScheme ?? 'light'].systemGray6 }]}>
          <View style={styles.profileRow}>
            <Ionicons
              name="person-circle"
              size={50}
              color={Colors[colorScheme ?? 'light'].tint}
            />
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: Colors[colorScheme ?? 'light'].text }]}>
                {mockUser.name}
              </Text>
              <Text style={[styles.profileEmail, { color: Colors[colorScheme ?? 'light'].secondary }]}>
                {mockUser.email}
              </Text>
            </View>
          </View>
        </View>

        {/* App Info Section */}
        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionHeader, { color: Colors[colorScheme ?? 'light'].secondary }]}>
            앱 정보
          </Text>

          <View style={[styles.section, { backgroundColor: Colors[colorScheme ?? 'light'].systemGray6 }]}>
            <View style={styles.settingRow}>
              <Text style={[styles.settingLabel, { color: Colors[colorScheme ?? 'light'].text }]}>
                버전
              </Text>
              <Text style={[styles.settingValue, { color: Colors[colorScheme ?? 'light'].secondary }]}>
                1.0.0
              </Text>
            </View>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow}>
              <Text style={[styles.settingLabel, { color: Colors[colorScheme ?? 'light'].text }]}>
                개발자 정보
              </Text>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors[colorScheme ?? 'light'].secondary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Storage Section */}
        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionHeader, { color: Colors[colorScheme ?? 'light'].secondary }]}>
            저장 공간
          </Text>

          <View style={[styles.section, { backgroundColor: Colors[colorScheme ?? 'light'].systemGray6 }]}>
            <TouchableOpacity style={styles.settingRow} onPress={clearCache}>
              <Text style={[styles.settingLabel, { color: Colors[colorScheme ?? 'light'].text }]}>
                캐시 삭제
              </Text>
              <Ionicons
                name="refresh"
                size={20}
                color={Colors[colorScheme ?? 'light'].secondary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Section */}
        <View style={styles.sectionContainer}>
          <View style={[styles.section, { backgroundColor: Colors[colorScheme ?? 'light'].systemGray6 }]}>
            <TouchableOpacity style={styles.settingRow} onPress={handleLogout}>
              <Text style={[styles.logoutText, { color: '#FF3B30' }]}>로그아웃</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionContainer: {
    marginTop: 24,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  section: {
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 8,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  profileInfo: {
    marginLeft: 12,
    gap: 4,
  },
  profileName: {
    fontSize: 17,
    fontWeight: '600',
  },
  profileEmail: {
    fontSize: 15,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  settingLabel: {
    fontSize: 17,
  },
  settingValue: {
    fontSize: 17,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#C6C6C8',
    marginHorizontal: 16,
  },
  logoutText: {
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
    width: '100%',
  },
});
