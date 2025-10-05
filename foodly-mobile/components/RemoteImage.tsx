/**
 * RemoteImage component with caching
 * Matches Swift RemoteImage/ImageLoader implementation
 */

import React, { useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

interface RemoteImageProps {
  uri: string;
  aspectRatio?: number;
  style?: any;
}

// Update with your backend URL
const BASE_URL = __DEV__
  ? 'https://ada0fddcb764.ngrok-free.app'
  : 'https://your-heroku-app.herokuapp.com';

export default function RemoteImage({ uri, aspectRatio = 4 / 3, style }: RemoteImageProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const colorScheme = useColorScheme();

  // Construct full URL from relative path
  const fullUrl = uri.startsWith('http') ? uri : `${BASE_URL}${uri}`;

  return (
    <View style={[styles.container, { aspectRatio }, style]}>
      <Image
        source={{ uri: fullUrl }}
        style={styles.image}
        contentFit="cover"
        transition={200}
        cachePolicy="memory-disk" // Matches Swift's NSCache + URLCache
        onLoadStart={() => setLoading(true)}
        onLoad={() => {
          setLoading(false);
          setError(false);
        }}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />

      {/* Loading indicator */}
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].tint} />
        </View>
      )}

      {/* Error placeholder */}
      {error && !loading && (
        <View
          style={[
            styles.errorContainer,
            { backgroundColor: Colors[colorScheme ?? 'light'].systemGray6 },
          ]}
        >
          {/* Could add an icon here if needed */}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  errorContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
