/**
 * Camera Screen - Food Photo Capture and AI Analysis
 * Exact replica of Swift CameraView.swift
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { Stack } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { FoodAnalysisResponse } from '@/types/models';
import { mockUser } from '@/types/models';
import { formatKoreanNumber, formatKoreanDecimal } from '@/utils/korean';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import apiService from '@/services/api';

export default function CameraScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<FoodAnalysisResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const colorScheme = useColorScheme();

  // Show error alert
  useEffect(() => {
    if (errorMessage) {
      Alert.alert('오류', errorMessage, [
        { text: '확인', onPress: () => setErrorMessage(null) },
      ]);
    }
  }, [errorMessage]);

  const pickImage = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert('권한 필요', '사진 라이브러리 접근 권한이 필요합니다');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setAnalysisResult(null); // Reset analysis
      }
    } catch (error: any) {
      setErrorMessage('이미지 선택 중 오류가 발생했습니다');
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    // Haptic feedback when starting
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    setIsAnalyzing(true);
    try {
      const result = await apiService.uploadImage(selectedImage);
      setAnalysisResult(result);

      // Success haptic
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error: any) {
      // Error haptic
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setErrorMessage(error.message || '분석 중 오류가 발생했습니다');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const saveEntry = async () => {
    if (!analysisResult) return;

    setIsAnalyzing(true);
    try {
      await apiService.createEntry(mockUser.id, analysisResult);

      // Success haptic
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      // Show success alert
      Alert.alert(
        '저장 완료',
        '음식이 성공적으로 기록되었습니다',
        [
          {
            text: '확인',
            onPress: () => {
              setSelectedImage(null);
              setAnalysisResult(null);
            },
          },
        ]
      );
    } catch (error: any) {
      // Error haptic
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setErrorMessage(error.message || '저장 중 오류가 발생했습니다');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetImage = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: '음식 추가',
          headerLargeTitle: false,
        }}
      />

      <View style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
        {!selectedImage ? (
          // Placeholder view
          <View style={styles.placeholderContainer}>
            <Ionicons name="camera" size={80} color={Colors[colorScheme ?? 'light'].tint} />
            <Text style={[styles.placeholderTitle, { color: Colors[colorScheme ?? 'light'].text }]}>
              음식 사진 촬영하기
            </Text>
            <Text style={[styles.placeholderSubtitle, { color: Colors[colorScheme ?? 'light'].secondary }]}>
              사진을 촬영하거나 갤러리에서 선택하세요
            </Text>

            <TouchableOpacity
              style={[styles.selectButton, { backgroundColor: Colors[colorScheme ?? 'light'].tint }]}
              onPress={pickImage}
            >
              <Ionicons name="images" size={20} color="white" />
              <Text style={styles.selectButtonText}>사진 선택</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Image preview view
          <ScrollView style={styles.previewScrollView} contentContainerStyle={styles.previewContent}>
            <Image source={{ uri: selectedImage }} style={styles.previewImage} resizeMode="contain" />

            {analysisResult && (
              <View style={[styles.resultCard, { backgroundColor: Colors[colorScheme ?? 'light'].systemGray6 }]}>
                <Text style={[styles.resultTitle, { color: Colors[colorScheme ?? 'light'].text }]}>
                  {analysisResult.foodNameKr}
                </Text>

                <View style={styles.macroList}>
                  <MacroRow label="칼로리:" value={`${formatKoreanNumber(analysisResult.calories)} kcal`} />
                  <MacroRow label="단백질:" value={`${formatKoreanDecimal(analysisResult.protein, 1)}g`} />
                  <MacroRow label="탄수화물:" value={`${formatKoreanDecimal(analysisResult.carbs, 1)}g`} />
                  <MacroRow label="지방:" value={`${formatKoreanDecimal(analysisResult.fats, 1)}g`} />
                </View>
              </View>
            )}

            <View style={styles.buttonRow}>
              {!analysisResult ? (
                <>
                  <TouchableOpacity
                    style={[styles.secondaryButton, { borderColor: Colors[colorScheme ?? 'light'].tint }]}
                    onPress={resetImage}
                  >
                    <Text style={[styles.secondaryButtonText, { color: Colors[colorScheme ?? 'light'].tint }]}>
                      다시 선택
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.primaryButton, { backgroundColor: Colors[colorScheme ?? 'light'].tint }]}
                    onPress={analyzeImage}
                  >
                    <Text style={styles.primaryButtonText}>분석하기</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <TouchableOpacity
                    style={[styles.secondaryButton, { borderColor: Colors[colorScheme ?? 'light'].tint }]}
                    onPress={resetImage}
                  >
                    <Text style={[styles.secondaryButtonText, { color: Colors[colorScheme ?? 'light'].tint }]}>
                      취소
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.primaryButton, { backgroundColor: Colors[colorScheme ?? 'light'].tint }]}
                    onPress={saveEntry}
                  >
                    <Text style={styles.primaryButtonText}>저장</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </ScrollView>
        )}

        {/* Analyzing overlay */}
        {isAnalyzing && (
          <View style={styles.analyzingOverlay}>
            <View style={[styles.analyzingBox, { backgroundColor: Colors[colorScheme ?? 'light'].systemGray6 }]}>
              <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].tint} />
              <Text style={[styles.analyzingText, { color: Colors[colorScheme ?? 'light'].text }]}>
                AI가 음식을 분석 중입니다...
              </Text>
            </View>
          </View>
        )}
      </View>
    </>
  );
}

function MacroRow({ label, value }: { label: string; value: string }) {
  const colorScheme = useColorScheme();
  return (
    <View style={styles.macroRow}>
      <Text style={[styles.macroLabel, { color: Colors[colorScheme ?? 'light'].secondary }]}>{label}</Text>
      <Text style={[styles.macroValue, { color: Colors[colorScheme ?? 'light'].text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
    paddingHorizontal: 32,
  },
  placeholderTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  placeholderSubtitle: {
    fontSize: 15,
    textAlign: 'center',
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  selectButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
  },
  previewScrollView: {
    flex: 1,
  },
  previewContent: {
    padding: 20,
    gap: 20,
  },
  previewImage: {
    width: '100%',
    height: 300,
    borderRadius: 12,
  },
  resultCard: {
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  macroList: {
    gap: 8,
  },
  macroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  macroLabel: {
    fontSize: 15,
  },
  macroValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 16,
    paddingVertical: 8,
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontSize: 17,
    fontWeight: '600',
  },
  analyzingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  analyzingBox: {
    padding: 32,
    borderRadius: 16,
    gap: 16,
    alignItems: 'center',
  },
  analyzingText: {
    fontSize: 17,
    fontWeight: '600',
  },
});
