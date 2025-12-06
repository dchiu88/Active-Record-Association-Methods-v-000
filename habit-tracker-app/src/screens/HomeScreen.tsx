/**
 * HomeScreen - Main screen showing all habits
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackParamList, Habit, HabitCompletion, HabitStats } from '../types';
import { StorageService } from '../services/storage';
import { getTodayString } from '../utils/dateUtils';
import { calculateHabitStats } from '../utils/statsUtils';
import HabitCard from '../components/HabitCard';
import EmptyState from '../components/EmptyState';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<HabitCompletion[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [habitsData, completionsData] = await Promise.all([
        StorageService.getHabits(),
        StorageService.getCompletions(),
      ]);

      // Filter out archived habits
      const activeHabits = habitsData.filter(h => !h.archived);
      setHabits(activeHabits);
      setCompletions(completionsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleToggleComplete = async (habit: Habit) => {
    const today = getTodayString();
    const isCompleted = await StorageService.isHabitCompletedOnDate(habit.id, today);

    try {
      if (isCompleted) {
        await StorageService.removeCompletion(habit.id, today);
      } else {
        const completion: HabitCompletion = {
          id: `${habit.id}-${today}-${Date.now()}`,
          habitId: habit.id,
          date: today,
          completedAt: new Date().toISOString(),
        };
        await StorageService.addCompletion(completion);
      }
      await loadData();
    } catch (error) {
      console.error('Error toggling completion:', error);
    }
  };

  const handleAddHabit = () => {
    navigation.navigate('AddHabit', {});
  };

  const handleHabitPress = (habitId: string) => {
    navigation.navigate('HabitDetail', { habitId });
  };

  const isHabitCompletedToday = (habitId: string): boolean => {
    const today = getTodayString();
    return completions.some(c => c.habitId === habitId && c.date === today);
  };

  const getHabitStats = (habitId: string): HabitStats => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) {
      return {
        habitId,
        currentStreak: 0,
        longestStreak: 0,
        totalCompletions: 0,
        completionRate: 0,
      };
    }

    const habitCompletions = completions.filter(c => c.habitId === habitId);
    return calculateHabitStats(habit, habitCompletions);
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleAddHabit} style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  if (habits.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState onAddHabit={handleAddHabit} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HabitCard
            habit={item}
            stats={getHabitStats(item.id)}
            isCompletedToday={isHabitCompletedToday(item.id)}
            onPress={() => handleHabitPress(item.id)}
            onToggleComplete={() => handleToggleComplete(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#6C63FF"
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
  },
  listContent: {
    paddingVertical: 8,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  addButtonText: {
    fontSize: 24,
    color: '#6C63FF',
    fontWeight: '600',
  },
});

export default HomeScreen;
