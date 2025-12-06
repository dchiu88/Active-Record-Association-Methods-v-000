/**
 * HabitCard component - displays a single habit with check button and stats
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Habit, HabitStats } from '../types';

interface HabitCardProps {
  habit: Habit;
  stats: HabitStats;
  isCompletedToday: boolean;
  onPress: () => void;
  onToggleComplete: () => void;
}

const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  stats,
  isCompletedToday,
  onPress,
  onToggleComplete,
}) => {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={[styles.colorBar, { backgroundColor: habit.color }]} />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{habit.name}</Text>
            {habit.description && (
              <Text style={styles.description} numberOfLines={1}>
                {habit.description}
              </Text>
            )}
          </View>

          <TouchableOpacity
            onPress={onToggleComplete}
            style={[
              styles.checkButton,
              isCompletedToday && { backgroundColor: habit.color },
            ]}
          >
            {isCompletedToday && <Text style={styles.checkMark}>✓</Text>}
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>🔥 {stats.currentStreak}</Text>
            <Text style={styles.statLabel}>Current Streak</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statValue}>📊 {stats.completionRate}%</Text>
            <Text style={styles.statLabel}>Completion Rate</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statValue}>✅ {stats.totalCompletions}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  colorBar: {
    width: 6,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  checkButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkMark: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#95A5A6',
  },
});

export default HabitCard;
