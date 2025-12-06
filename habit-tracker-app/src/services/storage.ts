/**
 * Storage service for persisting habits and completions using AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit, HabitCompletion } from '../types';

const HABITS_KEY = '@habits';
const COMPLETIONS_KEY = '@completions';

export const StorageService = {
  // Habit operations
  async getHabits(): Promise<Habit[]> {
    try {
      const data = await AsyncStorage.getItem(HABITS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading habits:', error);
      return [];
    }
  },

  async saveHabits(habits: Habit[]): Promise<void> {
    try {
      await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    } catch (error) {
      console.error('Error saving habits:', error);
      throw error;
    }
  },

  async addHabit(habit: Habit): Promise<void> {
    const habits = await this.getHabits();
    habits.push(habit);
    await this.saveHabits(habits);
  },

  async updateHabit(updatedHabit: Habit): Promise<void> {
    const habits = await this.getHabits();
    const index = habits.findIndex(h => h.id === updatedHabit.id);
    if (index !== -1) {
      habits[index] = updatedHabit;
      await this.saveHabits(habits);
    }
  },

  async deleteHabit(habitId: string): Promise<void> {
    const habits = await this.getHabits();
    const filtered = habits.filter(h => h.id !== habitId);
    await this.saveHabits(filtered);

    // Also delete associated completions
    const completions = await this.getCompletions();
    const filteredCompletions = completions.filter(c => c.habitId !== habitId);
    await this.saveCompletions(filteredCompletions);
  },

  // Completion operations
  async getCompletions(): Promise<HabitCompletion[]> {
    try {
      const data = await AsyncStorage.getItem(COMPLETIONS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading completions:', error);
      return [];
    }
  },

  async saveCompletions(completions: HabitCompletion[]): Promise<void> {
    try {
      await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completions));
    } catch (error) {
      console.error('Error saving completions:', error);
      throw error;
    }
  },

  async addCompletion(completion: HabitCompletion): Promise<void> {
    const completions = await this.getCompletions();
    completions.push(completion);
    await this.saveCompletions(completions);
  },

  async removeCompletion(habitId: string, date: string): Promise<void> {
    const completions = await this.getCompletions();
    const filtered = completions.filter(
      c => !(c.habitId === habitId && c.date === date)
    );
    await this.saveCompletions(filtered);
  },

  async getCompletionsForHabit(habitId: string): Promise<HabitCompletion[]> {
    const completions = await this.getCompletions();
    return completions.filter(c => c.habitId === habitId);
  },

  async isHabitCompletedOnDate(habitId: string, date: string): Promise<boolean> {
    const completions = await this.getCompletions();
    return completions.some(c => c.habitId === habitId && c.date === date);
  },

  // Utility
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([HABITS_KEY, COMPLETIONS_KEY]);
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }
};
