/**
 * Korean localization utilities
 * Matches Swift Date+Korean.swift and Number+Korean.swift formatting
 */

import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

/**
 * Format date in Korean style: "10월 5일 일요일"
 * Matches Swift: M월 d일 EEEE
 */
export function formatKoreanDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'M월 d일 EEEE', { locale: ko });
}

/**
 * Format time in Korean style: "오후 2:30"
 * Matches Swift: a h:mm
 */
export function formatKoreanTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'a h:mm', { locale: ko });
}

/**
 * Format number with Korean locale (thousands separator)
 * Matches Swift NumberFormatter with ko_KR locale
 */
export function formatKoreanNumber(
  num: number,
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat('ko-KR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    ...options,
  }).format(num);
}

/**
 * Format decimal number with Korean locale
 * Matches Swift Double.toKoreanString(decimalPlaces:)
 */
export function formatKoreanDecimal(
  num: number,
  decimalPlaces: number = 1
): string {
  return new Intl.NumberFormat('ko-KR', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(num);
}

/**
 * Check if date is today
 */
export function isToday(date: Date | string): boolean {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  return (
    dateObj.getDate() === today.getDate() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getFullYear() === today.getFullYear()
  );
}

/**
 * Check if date is yesterday
 */
export function isYesterday(date: Date | string): boolean {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return (
    dateObj.getDate() === yesterday.getDate() &&
    dateObj.getMonth() === yesterday.getMonth() &&
    dateObj.getFullYear() === yesterday.getFullYear()
  );
}

/**
 * Get start of day
 * Matches Swift Calendar.current.startOfDay(for:)
 */
export function startOfDay(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const start = new Date(dateObj);
  start.setHours(0, 0, 0, 0);
  return start;
}
