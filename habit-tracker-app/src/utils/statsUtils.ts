/**
 * Utility functions for calculating habit statistics
 */

import { Habit, HabitCompletion, HabitStats } from '../types';
import { getTodayString, parseDate, formatDate } from './dateUtils';

export const calculateHabitStats = (
  habit: Habit,
  completions: HabitCompletion[]
): HabitStats => {
  const habitCompletions = completions
    .filter(c => c.habitId === habit.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (habitCompletions.length === 0) {
    return {
      habitId: habit.id,
      currentStreak: 0,
      longestStreak: 0,
      totalCompletions: 0,
      completionRate: 0,
    };
  }

  const currentStreak = calculateCurrentStreak(habitCompletions);
  const longestStreak = calculateLongestStreak(habitCompletions);
  const totalCompletions = habitCompletions.length;
  const completionRate = calculateCompletionRate(habit, habitCompletions);
  const lastCompletedDate = habitCompletions[0]?.date;

  return {
    habitId: habit.id,
    currentStreak,
    longestStreak,
    totalCompletions,
    completionRate,
    lastCompletedDate,
  };
};

const calculateCurrentStreak = (completions: HabitCompletion[]): number => {
  if (completions.length === 0) return 0;

  const today = getTodayString();
  const yesterday = formatDate(new Date(Date.now() - 86400000));

  // Check if completed today or yesterday to start counting
  const latestDate = completions[0].date;
  if (latestDate !== today && latestDate !== yesterday) {
    return 0;
  }

  let streak = 0;
  let currentDate = parseDate(latestDate);
  const completionDates = new Set(completions.map(c => c.date));

  while (completionDates.has(formatDate(currentDate))) {
    streak++;
    currentDate.setDate(currentDate.getDate() - 1);
  }

  return streak;
};

const calculateLongestStreak = (completions: HabitCompletion[]): number => {
  if (completions.length === 0) return 0;

  const sortedCompletions = [...completions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  let longestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < sortedCompletions.length; i++) {
    const prevDate = parseDate(sortedCompletions[i - 1].date);
    const currDate = parseDate(sortedCompletions[i].date);

    const daysDiff = Math.floor(
      (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === 1) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else if (daysDiff > 1) {
      currentStreak = 1;
    }
  }

  return longestStreak;
};

const calculateCompletionRate = (
  habit: Habit,
  completions: HabitCompletion[]
): number => {
  const createdDate = parseDate(habit.createdAt);
  const today = new Date();
  const daysSinceCreation = Math.max(
    1,
    Math.floor((today.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24)) + 1
  );

  const totalCompletions = completions.length;
  const rate = (totalCompletions / daysSinceCreation) * 100;

  return Math.min(100, Math.round(rate));
};

export const getCompletionMap = (
  completions: HabitCompletion[]
): Map<string, boolean> => {
  const map = new Map<string, boolean>();
  completions.forEach(c => {
    map.set(c.date, true);
  });
  return map;
};
