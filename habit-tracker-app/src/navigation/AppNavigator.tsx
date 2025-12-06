/**
 * Main navigation setup using React Navigation
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

// Screens
import HomeScreen from '../screens/HomeScreen';
import AddHabitScreen from '../screens/AddHabitScreen';
import HabitDetailScreen from '../screens/HabitDetailScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6C63FF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'My Habits',
            headerLargeTitle: true,
          }}
        />
        <Stack.Screen
          name="AddHabit"
          component={AddHabitScreen}
          options={({ route }) => ({
            title: route.params?.habitId ? 'Edit Habit' : 'Add New Habit',
            presentation: 'modal',
          })}
        />
        <Stack.Screen
          name="HabitDetail"
          component={HabitDetailScreen}
          options={{
            title: 'Habit Details',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
