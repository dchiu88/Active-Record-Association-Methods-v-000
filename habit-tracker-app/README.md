# 🎯 Habit Tracker App

A beautiful, production-ready mobile habit tracking application built with React Native, TypeScript, and Expo.

## ✨ Features

- **Create & Manage Habits**: Add custom habits with names, descriptions, and color coding
- **Daily Tracking**: Mark habits as complete with a simple tap
- **Streak Tracking**: Monitor current and longest streaks for each habit
- **Statistics**: View completion rates and total completions
- **30-Day Calendar**: Visual representation of your habit completion history
- **Persistent Storage**: All data saved locally using AsyncStorage
- **Beautiful UI**: Modern, intuitive interface with smooth animations
- **TypeScript**: Full type safety throughout the application

## 📱 Screenshots

The app features three main screens:
- **Home Screen**: View all habits with quick completion toggles
- **Add/Edit Habit**: Create or modify habits
- **Habit Detail**: Deep dive into individual habit statistics and history

## 🏗️ Architecture

```
habit-tracker-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── HabitCard.tsx   # Individual habit display card
│   │   ├── ColorPicker.tsx # Color selection component
│   │   └── EmptyState.tsx  # Empty state placeholder
│   ├── navigation/
│   │   └── AppNavigator.tsx # React Navigation setup
│   ├── screens/
│   │   ├── HomeScreen.tsx       # Main habit list screen
│   │   ├── AddHabitScreen.tsx   # Create/edit habits
│   │   └── HabitDetailScreen.tsx # Habit statistics & calendar
│   ├── services/
│   │   └── storage.ts      # AsyncStorage wrapper service
│   ├── types/
│   │   └── index.ts        # TypeScript type definitions
│   └── utils/
│       ├── dateUtils.ts    # Date manipulation helpers
│       └── statsUtils.ts   # Statistics calculation
├── App.tsx                 # App entry point
├── package.json
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- For iOS: **Xcode** (Mac only)
- For Android: **Android Studio** with Android SDK

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd habit-tracker-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Run on your device**:
   - **iOS Simulator**: Press `i` in the terminal or run `npm run ios`
   - **Android Emulator**: Press `a` in the terminal or run `npm run android`
   - **Physical Device**:
     - Install the **Expo Go** app from App Store or Google Play
     - Scan the QR code shown in the terminal

## 📦 Dependencies

### Core
- **react**: ^18.2.0
- **react-native**: ^0.73.0
- **expo**: ~50.0.0
- **typescript**: ^5.3.0

### Navigation
- **@react-navigation/native**: ^6.1.9
- **@react-navigation/native-stack**: ^6.9.17
- **react-native-screens**: ~3.29.0
- **react-native-safe-area-context**: 4.8.2

### Storage
- **@react-native-async-storage/async-storage**: 1.21.0

## 🎨 Color Customization

Habits can be customized with 10 beautiful preset colors:
- Red (#FF6B6B)
- Teal (#4ECDC4)
- Blue (#45B7D1)
- Light Salmon (#FFA07A)
- Mint (#98D8C8)
- Yellow (#F7DC6F)
- Purple (#BB8FCE)
- Orange (#F8B500)
- Sky Blue (#5DADE2)
- Green (#58D68D)

## 📊 Data Models

### Habit
```typescript
interface Habit {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon?: string;
  frequency: 'daily' | 'weekly' | 'custom';
  createdAt: string;
  archived: boolean;
}
```

### HabitCompletion
```typescript
interface HabitCompletion {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  completedAt: string; // ISO datetime
  notes?: string;
}
```

### HabitStats
```typescript
interface HabitStats {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionRate: number; // 0-100
  lastCompletedDate?: string;
}
```

## 🔧 Development

### Project Structure Explanation

**Components**: Reusable UI components that can be used across multiple screens.

**Services**: Business logic layer that handles data persistence and retrieval.

**Utils**: Helper functions for common operations like date formatting and statistics calculation.

**Types**: TypeScript definitions ensuring type safety throughout the app.

**Navigation**: Configuration for screen navigation using React Navigation.

### Key Features Implementation

**Streak Calculation**: Automatically calculates consecutive days of habit completion.

**Completion Rate**: Tracks percentage of days completed since habit creation.

**Calendar View**: Shows last 30 days with visual indicators for completed days.

**Local Storage**: All data persists locally using AsyncStorage - no server required.

## 🧪 Testing

To add tests (recommended for production):
```bash
npm install --save-dev jest @testing-library/react-native
```

## 📱 Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

Or use EAS Build (recommended):
```bash
npm install -g eas-cli
eas build --platform ios
eas build --platform android
```

## 🎯 Usage Guide

### Adding a Habit
1. Tap the **+** button in the top right
2. Enter a habit name (required)
3. Add an optional description
4. Choose a color
5. Select frequency (daily or weekly)
6. Tap **Save**

### Marking a Habit Complete
- Tap the circle on the right side of any habit card
- A checkmark appears when completed
- Tap again to undo

### Viewing Habit Details
- Tap anywhere on a habit card (except the completion circle)
- View detailed statistics and 30-day calendar
- See recent activity log

### Editing a Habit
1. Open habit details
2. Tap **Edit** in the top right
3. Make changes
4. Tap **Save**

### Deleting a Habit
1. Open habit details
2. Tap **Edit**
3. Scroll down and tap **Delete Habit**
4. Confirm deletion

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev/)
- Navigation by [React Navigation](https://reactnavigation.org/)
- Icons and design inspired by modern habit tracking apps

## 📞 Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.

---

**Happy habit tracking!** 🎉
