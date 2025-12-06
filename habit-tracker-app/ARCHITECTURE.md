# 🏛️ Architecture & Code Explanation

## Overview

This document explains how the Habit Tracker app works, the flow of data, and how each component interacts with others.

## 📊 Data Flow

```
User Action → Screen Component → Storage Service → AsyncStorage
                    ↓                    ↓
            Update Local State ← Retrieve Data
                    ↓
            Re-render UI with new data
```

## 🔑 Key Concepts

### 1. **Type Safety with TypeScript**

All data structures are strictly typed in `src/types/index.ts`:

```typescript
// Every habit has a defined structure
interface Habit {
  id: string;           // Unique identifier
  name: string;         // Habit name (required)
  description?: string; // Optional description
  color: string;        // Visual identifier
  frequency: 'daily' | 'weekly' | 'custom';
  createdAt: string;    // ISO datetime
  archived: boolean;    // Soft delete flag
}
```

This ensures you can never accidentally assign wrong data types or forget required fields.

### 2. **State Management**

Each screen manages its own state using React hooks:

- **useState**: For local component state (habits, completions, loading states)
- **useEffect**: For side effects (loading data on mount)
- **useFocusEffect**: For reloading data when screen comes into focus
- **useLayoutEffect**: For setting navigation options

**Example from HomeScreen.tsx:**
```typescript
const [habits, setHabits] = useState<Habit[]>([]);
const [completions, setCompletions] = useState<HabitCompletion[]>([]);
const [loading, setLoading] = useState(true);

useFocusEffect(
  useCallback(() => {
    loadData(); // Reload when screen is focused
  }, [])
);
```

### 3. **Data Persistence**

**StorageService** (`src/services/storage.ts`) abstracts AsyncStorage operations:

- All async storage operations are centralized
- Provides a clean API for CRUD operations
- Handles errors gracefully
- Supports atomic operations (getHabits, saveHabits, etc.)

**Example:**
```typescript
// Add a new habit
await StorageService.addHabit(newHabit);

// Check if completed today
const isCompleted = await StorageService.isHabitCompletedOnDate(habitId, date);
```

### 4. **Navigation Flow**

React Navigation manages screen transitions:

```
HomeScreen (Stack)
    ├─ AddHabitScreen (Modal)
    └─ HabitDetailScreen
        └─ AddHabitScreen (Modal, edit mode)
```

**Navigation Parameters:**
- `AddHabit`: `{ habitId?: string }` - If habitId exists, edit mode
- `HabitDetail`: `{ habitId: string }` - Required to show details

### 5. **Statistics Calculation**

`statsUtils.ts` contains pure functions for calculating metrics:

**Current Streak:**
```typescript
// Counts consecutive days from today backwards
// Returns 0 if not completed today or yesterday
calculateCurrentStreak(completions) → number
```

**Longest Streak:**
```typescript
// Finds the longest consecutive sequence of completions
calculateLongestStreak(completions) → number
```

**Completion Rate:**
```typescript
// (Total completions / Days since creation) * 100
// Capped at 100%
calculateCompletionRate(habit, completions) → number
```

## 🎨 Component Breakdown

### **HabitCard** (`src/components/HabitCard.tsx`)

**Purpose**: Display a single habit with stats and completion button

**Props:**
- `habit`: The habit data
- `stats`: Calculated statistics
- `isCompletedToday`: Boolean flag
- `onPress`: Navigate to detail screen
- `onToggleComplete`: Mark as complete/incomplete

**Features:**
- Color-coded left border
- Interactive completion button
- Three key stats displayed
- Optimized for touch interaction

### **ColorPicker** (`src/components/ColorPicker.tsx`)

**Purpose**: Allow users to select a color for their habit

**Features:**
- 10 preset colors
- Visual selection indicator
- Grid layout for easy selection

### **EmptyState** (`src/components/EmptyState.tsx`)

**Purpose**: Friendly placeholder when no habits exist

**Features:**
- Encouraging message
- Call-to-action button
- Centered, visually appealing layout

## 📱 Screen Deep Dive

### **HomeScreen** (`src/screens/HomeScreen.tsx`)

**Responsibilities:**
1. Load and display all active habits
2. Handle completion toggling
3. Navigate to add/edit/detail screens
4. Refresh data when screen is focused

**Key Functions:**

```typescript
loadData(): Fetches habits and completions from storage

handleToggleComplete(habit):
  - Checks if already completed today
  - Adds or removes completion record
  - Reloads data to update UI

isHabitCompletedToday(habitId):
  - Returns boolean for today's completion status

getHabitStats(habitId):
  - Calculates and returns statistics for a habit
```

### **AddHabitScreen** (`src/screens/AddHabitScreen.tsx`)

**Responsibilities:**
1. Create new habits
2. Edit existing habits
3. Delete habits
4. Validate input

**Modes:**
- **Add Mode**: No habitId parameter
- **Edit Mode**: habitId parameter present

**Validation:**
- Habit name is required
- Shows alert if name is empty

### **HabitDetailScreen** (`src/screens/HabitDetailScreen.tsx`)

**Responsibilities:**
1. Display detailed statistics
2. Show 30-day calendar view
3. List recent completions
4. Navigate to edit screen

**Features:**
- **Stats Grid**: 4 key metrics (current streak, longest streak, completion rate, total)
- **30-Day Calendar**: Visual representation of completion history
- **Recent Activity**: List of last 10 completions

## 🛠️ Utility Functions

### **dateUtils.ts**

Centralized date manipulation:

```typescript
formatDate(date): Converts Date to 'YYYY-MM-DD' string
getTodayString(): Returns today's date as string
getLast30Days(): Returns array of last 30 dates
getDaysBetween(date1, date2): Calculates days between dates
```

### **statsUtils.ts**

Statistics calculation:

```typescript
calculateHabitStats(habit, completions): Returns complete stats object
getCompletionMap(completions): Creates Map for O(1) lookup
```

## 🔄 Complete User Flow Example

**Adding and Completing a Habit:**

1. User taps "+" button on HomeScreen
2. HomeScreen navigates to AddHabitScreen
3. User fills in name, description, selects color
4. User taps "Save"
5. AddHabitScreen calls `StorageService.addHabit(newHabit)`
6. Storage service saves to AsyncStorage
7. Navigation goes back to HomeScreen
8. HomeScreen's `useFocusEffect` triggers
9. HomeScreen reloads data from storage
10. New habit appears in list
11. User taps completion circle
12. HomeScreen creates new HabitCompletion object
13. Calls `StorageService.addCompletion()`
14. Reloads data
15. Checkmark appears, stats update

## 🎯 Best Practices Used

1. **TypeScript strict mode**: Catch errors at compile time
2. **Component composition**: Small, reusable components
3. **Separation of concerns**: UI, business logic, and data layers separated
4. **Pure functions**: Utils are side-effect free and testable
5. **Error handling**: Try-catch blocks around async operations
6. **Loading states**: Show spinners during async operations
7. **Optimistic updates**: Immediate UI feedback
8. **Pull to refresh**: User can manually refresh data

## 🚀 Performance Optimizations

1. **useFocusEffect**: Only reload when screen is active
2. **useCallback**: Prevent unnecessary re-renders
3. **FlatList**: Efficient list rendering for large datasets
4. **Computed values**: Stats calculated on-demand, not stored

## 🔐 Data Persistence Strategy

**Why AsyncStorage?**
- No server required (offline-first)
- Simple API
- Persistent across app restarts
- Perfect for personal data

**Storage Keys:**
- `@habits`: Array of all habits
- `@completions`: Array of all completion records

**Data Integrity:**
- Deletions cascade (removing habit removes its completions)
- Dates stored in ISO format for consistency
- IDs generated using timestamp for uniqueness

## 📝 Adding New Features

Want to extend the app? Here's how:

### Adding a new screen:
1. Create component in `src/screens/`
2. Add route to `RootStackParamList` in `src/types/index.ts`
3. Add screen to navigator in `src/navigation/AppNavigator.tsx`

### Adding a new habit property:
1. Update `Habit` interface in `src/types/index.ts`
2. Update form in `AddHabitScreen.tsx`
3. Update display in relevant components

### Adding a new statistic:
1. Add to `HabitStats` interface
2. Implement calculation in `statsUtils.ts`
3. Display in `HabitDetailScreen.tsx`

---

This architecture ensures the app is:
- ✅ **Maintainable**: Clear separation of concerns
- ✅ **Scalable**: Easy to add new features
- ✅ **Testable**: Pure functions and isolated components
- ✅ **Type-safe**: TypeScript prevents runtime errors
- ✅ **User-friendly**: Smooth, intuitive interactions
