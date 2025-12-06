/**
 * HabitDetailScreen - Detailed view of a habit with calendar and statistics
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useFocusEffect } from '@react-navigation/native';
import { RootStackParamList, Habit, HabitCompletion, HabitStats } from '../types';
import { StorageService } from '../services/storage';
import { calculateHabitStats, getCompletionMap } from '../utils/statsUtils';
import { getLast30Days, formatDate, parseDate } from '../utils/dateUtils';

type HabitDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'HabitDetail'
>;
type HabitDetailScreenRouteProp = RouteProp<RootStackParamList, 'HabitDetail'>;

interface Props {
  navigation: HabitDetailScreenNavigationProp;
  route: HabitDetailScreenRouteProp;
}

const HabitDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { habitId } = route.params;
  const [habit, setHabit] = useState<Habit | null>(null);
  const [completions, setCompletions] = useState<HabitCompletion[]>([]);
  const [stats, setStats] = useState<HabitStats | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const habits = await StorageService.getHabits();
      const foundHabit = habits.find(h => h.id === habitId);

      if (!foundHabit) {
        navigation.goBack();
        return;
      }

      const habitCompletions = await StorageService.getCompletionsForHabit(habitId);
      const habitStats = calculateHabitStats(foundHabit, habitCompletions);

      setHabit(foundHabit);
      setCompletions(habitCompletions);
      setStats(habitStats);
    } catch (error) {
      console.error('Error loading habit details:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [habitId])
  );

  const handleEdit = () => {
    navigation.navigate('AddHabit', { habitId });
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleEdit}>
          <Text style={styles.editButton}>Edit</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  if (loading || !habit || !stats) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  const completionMap = getCompletionMap(completions);
  const last30Days = getLast30Days();

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: habit.color }]}>
        <Text style={styles.habitName}>{habit.name}</Text>
        {habit.description && (
          <Text style={styles.habitDescription}>{habit.description}</Text>
        )}
      </View>

      {/* Statistics */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>🔥</Text>
          <Text style={styles.statValue}>{stats.currentStreak}</Text>
          <Text style={styles.statLabel}>Current Streak</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>🏆</Text>
          <Text style={styles.statValue}>{stats.longestStreak}</Text>
          <Text style={styles.statLabel}>Longest Streak</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>📊</Text>
          <Text style={styles.statValue}>{stats.completionRate}%</Text>
          <Text style={styles.statLabel}>Completion Rate</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>✅</Text>
          <Text style={styles.statValue}>{stats.totalCompletions}</Text>
          <Text style={styles.statLabel}>Total Completed</Text>
        </View>
      </View>

      {/* Calendar */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Last 30 Days</Text>
        <View style={styles.calendar}>
          {last30Days.map((date) => {
            const isCompleted = completionMap.has(date);
            const dayOfWeek = parseDate(date).getDay();
            const dayName = ['S', 'M', 'T', 'W', 'T', 'F', 'S'][dayOfWeek];
            const dayNumber = parseDate(date).getDate();

            return (
              <View key={date} style={styles.calendarDay}>
                <Text style={styles.dayName}>{dayName}</Text>
                <View
                  style={[
                    styles.dayCircle,
                    isCompleted && { backgroundColor: habit.color },
                  ]}
                >
                  <Text
                    style={[
                      styles.dayNumber,
                      isCompleted && styles.dayNumberCompleted,
                    ]}
                  >
                    {dayNumber}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {completions.length === 0 ? (
          <View style={styles.emptyActivity}>
            <Text style={styles.emptyActivityText}>
              No completions yet. Start building your streak!
            </Text>
          </View>
        ) : (
          <View style={styles.activityList}>
            {completions
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .slice(0, 10)
              .map((completion) => {
                const date = parseDate(completion.date);
                const dateStr = date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });

                return (
                  <View key={completion.id} style={styles.activityItem}>
                    <View
                      style={[styles.activityDot, { backgroundColor: habit.color }]}
                    />
                    <Text style={styles.activityDate}>{dateStr}</Text>
                    <Text style={styles.activityCheck}>✓</Text>
                  </View>
                );
              })}
          </View>
        )}
      </View>
    </ScrollView>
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
  header: {
    padding: 24,
    alignItems: 'center',
  },
  habitName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  habitDescription: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    textAlign: 'center',
  },
  editButton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#fff',
    margin: 12,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 16,
  },
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  calendarDay: {
    alignItems: 'center',
    width: 40,
  },
  dayName: {
    fontSize: 10,
    color: '#95A5A6',
    marginBottom: 4,
    fontWeight: '600',
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7F8C8D',
  },
  dayNumberCompleted: {
    color: '#fff',
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  activityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  activityDate: {
    flex: 1,
    fontSize: 14,
    color: '#2C3E50',
  },
  activityCheck: {
    fontSize: 18,
    color: '#27AE60',
  },
  emptyActivity: {
    padding: 24,
    alignItems: 'center',
  },
  emptyActivityText: {
    fontSize: 14,
    color: '#95A5A6',
    textAlign: 'center',
  },
});

export default HabitDetailScreen;
