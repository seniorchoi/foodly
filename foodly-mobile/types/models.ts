/**
 * Type definitions matching Swift models
 * Matches backend API response structure
 */

export interface User {
  id: number;
  email: string;
  name: string;
  authProvider: string;
  createdAt: string;
}

export interface FoodEntry {
  id: number;
  userId: number;
  imageUrl: string;
  foodNameKr: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  timestamp: string;
  createdAt: string;
}

export interface FoodAnalysisResponse {
  foodNameKr: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  imageUrl: string;
}

// API Error types
export enum APIErrorType {
  INVALID_URL = 'INVALID_URL',
  NETWORK_ERROR = 'NETWORK_ERROR',
  INVALID_RESPONSE = 'INVALID_RESPONSE',
  DECODING_ERROR = 'DECODING_ERROR',
  SERVER_ERROR = 'SERVER_ERROR',
}

export class APIError extends Error {
  type: APIErrorType;

  constructor(type: APIErrorType, message: string) {
    super(message);
    this.type = type;
    this.name = 'APIError';
  }
}

// Mock user for development (matching Swift User.mock)
export const mockUser: User = {
  id: 1,
  email: 'test@foodly.com',
  name: '테스트 사용자',
  authProvider: 'mock',
  createdAt: new Date().toISOString(),
};

// Mock entries for development
export const mockEntries: FoodEntry[] = [
  {
    id: 1,
    userId: 1,
    imageUrl: '/uploads/test1.jpg',
    foodNameKr: '김치찌개',
    calories: 450,
    protein: 25.5,
    carbs: 35.0,
    fats: 18.5,
    timestamp: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    userId: 1,
    imageUrl: '/uploads/test2.jpg',
    foodNameKr: '비빔밥',
    calories: 550,
    protein: 20.0,
    carbs: 80.0,
    fats: 15.0,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 3,
    userId: 1,
    imageUrl: '/uploads/test3.jpg',
    foodNameKr: '불고기',
    calories: 380,
    protein: 35.0,
    carbs: 15.0,
    fats: 22.0,
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
];
