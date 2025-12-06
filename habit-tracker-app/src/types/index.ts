/**
 * Core data types for the Habit Tracker app
 */

// Represents a single habit
export interface Habit {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon?: string;
  frequency: 'daily' | 'weekly' | 'custom';
  targetDays?: number[]; // For weekly: [0,1,2,3,4,5,6] where 0=Sunday
  createdAt: string;
  archived: boolean;
}

// Represents a completion record for a habit
export interface HabitCompletion {
  id: string;
  habitId: string;
  date: string; // ISO date string (YYYY-MM-DD)
  completedAt: string; // ISO datetime string
  notes?: string;
}

// Statistics for a single habit
export interface HabitStats {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionRate: number; // 0-100
  lastCompletedDate?: string;
}

// Navigation types
export type RootStackParamList = {
  Home: undefined;
  AddHabit: { habitId?: string }; // habitId present when editing
  HabitDetail: { habitId: string };
};

// Color options for habits
export const HABIT_COLORS = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Blue
  '#FFA07A', // Light Salmon
  '#98D8C8', // Mint
  '#F7DC6F', // Yellow
  '#BB8FCE', // Purple
  '#F8B500', // Orange
  '#5DADE2', // Sky Blue
  '#58D68D', // Green
] as const;

export type HabitColor = typeof HABIT_COLORS[number];
