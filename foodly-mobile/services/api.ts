/**
 * API Service - matches Swift APIService.swift
 * Uses axios for HTTP requests with ngrok tunnel support
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import { FoodEntry, FoodAnalysisResponse, APIError, APIErrorType } from '@/types/models';

// API Configuration
// Update this URL when using ngrok tunnel
const BASE_URL = __DEV__
  ? 'https://ada0fddcb764.ngrok-free.app/api' // Development (update with your ngrok URL)
  : 'https://your-heroku-app.herokuapp.com/api'; // Production

class APIService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: 30000, // 30 seconds (matches Swift)
      headers: {
        'Content-Type': 'application/json',
        // ngrok bypass header (matches Swift configuration)
        'ngrok-skip-browser-warning': 'true',
      },
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        return Promise.reject(this.handleError(error));
      }
    );
  }

  /**
   * Handle API errors and convert to Korean messages
   * Matches Swift APIError localizedDescription
   */
  private handleError(error: AxiosError): APIError {
    if (error.response) {
      // Server responded with error status
      const serverMessage =
        (error.response.data as any)?.error || '서버 오류가 발생했습니다';
      return new APIError(APIErrorType.SERVER_ERROR, serverMessage);
    } else if (error.request) {
      // No response received
      return new APIError(
        APIErrorType.NETWORK_ERROR,
        `네트워크 오류: ${error.message}`
      );
    } else if (error.code === 'ERR_BAD_REQUEST') {
      return new APIError(APIErrorType.INVALID_URL, '잘못된 URL입니다');
    } else {
      return new APIError(
        APIErrorType.INVALID_RESPONSE,
        '서버 응답이 올바르지 않습니다'
      );
    }
  }

  /**
   * Upload image for AI analysis
   * Matches Swift: uploadImage(_ image: UIImage)
   */
  async uploadImage(imageUri: string): Promise<FoodAnalysisResponse> {
    try {
      const formData = new FormData();

      // Create file object from URI
      const filename = imageUri.split('/').pop() || 'food.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      formData.append('image', {
        uri: imageUri,
        name: filename,
        type,
      } as any);

      const response = await this.client.post<FoodAnalysisResponse>(
        '/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      // Convert snake_case to camelCase
      const data = response.data as any;
      return {
        foodNameKr: data.food_name_kr || data.foodNameKr,
        calories: data.calories,
        protein: data.protein,
        carbs: data.carbs,
        fats: data.fats,
        imageUrl: data.image_url || data.imageUrl,
      };
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      throw this.handleError(error as AxiosError);
    }
  }

  /**
   * Create food entry
   * Matches Swift: createEntry(userId:analysisResult:)
   */
  async createEntry(
    userId: number,
    analysisResult: FoodAnalysisResponse
  ): Promise<FoodEntry> {
    try {
      const requestBody = {
        user_id: userId,
        image_url: analysisResult.imageUrl,
        food_name_kr: analysisResult.foodNameKr,
        calories: analysisResult.calories,
        protein: analysisResult.protein,
        carbs: analysisResult.carbs,
        fats: analysisResult.fats,
      };

      const response = await this.client.post<any>('/entries', requestBody);

      // Convert snake_case to camelCase
      const data = response.data;
      return {
        id: data.id,
        userId: data.user_id,
        imageUrl: data.image_url,
        foodNameKr: data.food_name_kr,
        calories: data.calories,
        protein: data.protein,
        carbs: data.carbs,
        fats: data.fats,
        timestamp: data.timestamp,
        createdAt: data.created_at,
      };
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      throw this.handleError(error as AxiosError);
    }
  }

  /**
   * Get all entries for user
   * Matches Swift: getEntries(userId:limit:)
   */
  async getEntries(userId: number, limit: number = 50): Promise<FoodEntry[]> {
    try {
      const response = await this.client.get<any[]>('/entries', {
        params: { user_id: userId, limit },
      });

      // Convert snake_case to camelCase
      return response.data.map((entry) => ({
        id: entry.id,
        userId: entry.user_id,
        imageUrl: entry.image_url,
        foodNameKr: entry.food_name_kr,
        calories: entry.calories,
        protein: entry.protein,
        carbs: entry.carbs,
        fats: entry.fats,
        timestamp: entry.timestamp,
        createdAt: entry.created_at,
      }));
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      throw this.handleError(error as AxiosError);
    }
  }

  /**
   * Get entries for specific date
   * Matches Swift: getEntriesByDate(userId:date:)
   */
  async getEntriesByDate(userId: number, date: Date): Promise<FoodEntry[]> {
    try {
      const dateString = date.toISOString().split('T')[0]; // YYYY-MM-DD
      const response = await this.client.get<any[]>(`/entries/${dateString}`, {
        params: { user_id: userId },
      });

      // Convert snake_case to camelCase
      return response.data.map((entry) => ({
        id: entry.id,
        userId: entry.user_id,
        imageUrl: entry.image_url,
        foodNameKr: entry.food_name_kr,
        calories: entry.calories,
        protein: entry.protein,
        carbs: entry.carbs,
        fats: entry.fats,
        timestamp: entry.timestamp,
        createdAt: entry.created_at,
      }));
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      throw this.handleError(error as AxiosError);
    }
  }

  /**
   * Delete entry
   * Matches Swift: deleteEntry(id:)
   */
  async deleteEntry(id: number): Promise<void> {
    try {
      await this.client.delete(`/entries/${id}`);
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      throw this.handleError(error as AxiosError);
    }
  }
}

// Export singleton instance
export default new APIService();
