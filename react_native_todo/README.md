# React Native Todo App 📱

A modern, feature-rich todo application built with React Native, Expo, and TypeScript. This app provides a comprehensive task management system with priority levels, due dates, search functionality, and detailed statistics.

## 🚀 Features

### Core Functionality
- ✅ **Complete CRUD Operations** - Create, Read, Update, Delete todos
- 🎯 **Priority Management** - Three priority levels (High, Medium, Low) with color coding
- 📅 **Due Date Support** - Set and track task deadlines with overdue indicators
- 🔍 **Advanced Search & Filter** - Real-time search and filter by priority/status
- 📊 **Statistics Dashboard** - Comprehensive insights and progress tracking
- 💾 **Local Storage** - Persistent data using AsyncStorage
- 🎨 **Modern UI Design** - Material Design inspired interface
- 📱 **Cross-Platform** - Runs on both iOS and Android

### Technical Features
- 🔷 **TypeScript** - Full type safety and better developer experience
- ⚛️ **React Context API** - Centralized state management
- 🧭 **Navigation** - Bottom tab navigation with React Navigation
- 📦 **Expo Managed Workflow** - Easy development and deployment
- 🎭 **Vector Icons** - Beautiful iconography with Expo Vector Icons
- 📱 **Safe Area Support** - Proper handling of device notches and safe areas

## 🛠️ Technology Stack

- **React Native** 0.74.5 - Cross-platform mobile framework
- **Expo SDK** 51+ - Development platform and tools
- **TypeScript** - Static type checking
- **React Navigation v6** - Navigation library
- **AsyncStorage** - Local data persistence
- **React Context + useReducer** - State management
- **Expo Vector Icons** - Icon library
- **React Native DateTimePicker** - Date selection component

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **Expo CLI** (`npm install -g @expo/cli`)
- **Android Studio** (for Android development) or **Xcode** (for iOS development)
- **Expo Go app** installed on your mobile device (for testing)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Seth724/mobile-app-dev.git
cd mobile-app-dev/react_native_todo
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npx expo start
```

### 4. Run on Device/Emulator

#### Option A: Using Expo Go (Recommended for development)
1. Install Expo Go on your mobile device
2. Scan the QR code displayed in terminal
3. The app will open in Expo Go

#### Option B: Using Android Emulator
```bash
npx expo run:android
```

#### Option C: Using iOS Simulator (macOS only)
```bash
npx expo run:ios
```

## 📁 Project Structure

```
react_native_todo/
├── src/                          # Source code directory
│   ├── components/               # Reusable UI components
│   │   ├── TodoItem.tsx         # Individual todo item component
│   │   ├── AddTodoModal.tsx     # Modal for adding new todos
│   │   ├── EditTodoModal.tsx    # Modal for editing existing todos
│   │   ├── SearchBar.tsx        # Search input component
│   │   ├── FilterBar.tsx        # Filter chips component
│   │   └── EmptyState.tsx       # Empty state placeholder
│   ├── context/                 # React Context for state management
│   │   └── TodoContext.tsx      # Global todo state and actions
│   ├── screens/                 # Screen components
│   │   ├── HomeScreen.tsx       # Main todo list screen
│   │   └── StatsScreen.tsx      # Statistics and analytics screen
│   ├── services/                # Business logic and data layer
│   │   └── todoService.ts       # AsyncStorage operations
│   └── types/                   # TypeScript type definitions
│       └── Todo.ts              # Todo interfaces and enums
├── App.tsx                      # Root component with navigation
├── package.json                 # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── types.d.ts                  # Additional type declarations
└── README.md                   # This file
```

## 📝 File Explanations

### Core Application Files

#### `App.tsx`
- **Purpose**: Root component that sets up the entire application
- **What it does**: 
  - Configures React Navigation with bottom tab navigation
  - Sets up TodoProvider for global state management
  - Defines tab icons and styling
  - Wraps app in SafeAreaProvider for proper device handling

#### `src/context/TodoContext.tsx`
- **Purpose**: Centralized state management using React Context API
- **What it does**:
  - Manages global todo state with useReducer
  - Provides actions for CRUD operations
  - Handles filtering and search functionality
  - Exposes custom hook `useTodos()` for components
  - Manages loading states and error handling

#### `src/services/todoService.ts`
- **Purpose**: Data persistence layer using AsyncStorage
- **What it does**:
  - Handles all AsyncStorage operations (save/load)
  - Implements CRUD operations for todos
  - Provides utility functions for todo management
  - Handles data serialization/deserialization
  - Manages error handling for storage operations

#### `src/types/Todo.ts`
- **Purpose**: TypeScript type definitions and utilities
- **What it does**:
  - Defines Todo interface and Priority enum
  - Provides utility functions for priority handling
  - Defines request/response interfaces
  - Includes color and label mapping functions

### Screen Components

#### `src/screens/HomeScreen.tsx`
- **Purpose**: Main screen displaying todo list
- **What it does**:
  - Displays todo statistics overview
  - Renders search and filter components
  - Shows paginated todo list with TodoItem components
  - Handles pull-to-refresh functionality
  - Manages add todo modal visibility
  - Provides clear completed todos functionality

#### `src/screens/StatsScreen.tsx`
- **Purpose**: Analytics and statistics dashboard
- **What it does**:
  - Calculates and displays todo statistics
  - Shows completion progress with visual indicators
  - Displays priority breakdown with charts
  - Provides intelligent insights based on user data
  - Implements refresh functionality for real-time stats

### UI Components

#### `src/components/TodoItem.tsx`
- **Purpose**: Individual todo item representation
- **What it does**:
  - Displays todo text, priority, and due date
  - Handles completion toggle with animation
  - Shows edit and delete action buttons
  - Implements priority color coding
  - Handles overdue date highlighting

#### `src/components/AddTodoModal.tsx`
- **Purpose**: Modal form for creating new todos
- **What it does**:
  - Provides form inputs for todo creation
  - Handles priority selection with visual feedback
  - Manages due date selection with DateTimePicker
  - Validates input data before submission
  - Includes helpful tips for users

#### `src/components/EditTodoModal.tsx`
- **Purpose**: Modal form for editing existing todos
- **What it does**:
  - Pre-populates form with existing todo data
  - Allows modification of all todo properties
  - Shows current completion status
  - Displays todo creation timestamp
  - Handles form validation and submission

#### `src/components/SearchBar.tsx`
- **Purpose**: Search input component
- **What it does**:
  - Provides real-time search functionality
  - Includes search icon and clear button
  - Handles text input with proper styling
  - Updates global search filter state

#### `src/components/FilterBar.tsx`
- **Purpose**: Filter chips for todo categorization
- **What it does**:
  - Provides filter buttons for different todo states
  - Handles priority-based filtering
  - Shows active filter states visually
  - Includes clear all filters functionality

#### `src/components/EmptyState.tsx`
- **Purpose**: Placeholder when no todos match criteria
- **What it does**:
  - Shows different messages based on filter state
  - Provides helpful tips for new users
  - Includes attractive placeholder graphics
  - Guides users on how to get started

## 🎯 Usage Guide

### Adding a New Todo
1. Tap the blue "+" button on the home screen
2. Enter your task description
3. Select priority level (Low, Medium, High)
4. Optionally set a due date
5. Tap "Add" to save

### Managing Todos
- **Complete**: Tap the circle next to a todo to mark as complete
- **Edit**: Tap the edit icon to modify todo details
- **Delete**: Tap the trash icon to remove a todo

### Filtering and Search
- Use the search bar to find specific todos
- Tap filter chips to view todos by status or priority
- Combine search and filters for precise results

### Viewing Statistics
- Switch to the "Stats" tab to see analytics
- View completion rates and priority breakdowns
- Get insights and recommendations

## 🔧 Configuration

### Customizing Colors
Edit priority colors in `src/types/Todo.ts`:
```typescript
export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case Priority.HIGH: return '#FF5722';    // Red
    case Priority.MEDIUM: return '#FF9800';  // Orange
    case Priority.LOW: return '#4CAF50';     // Green
  }
};
```

### Modifying Storage Key
Change the storage key in `src/services/todoService.ts`:
```typescript
const STORAGE_KEY = '@todo_app_todos'; // Modify this
```

## 🚀 Building for Production

### Android APK
```bash
npx expo build:android
```

### iOS IPA (requires Apple Developer account)
```bash
npx expo build:ios
```

### Expo Application Services (EAS)
```bash
npm install -g eas-cli
eas build --platform android
```

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler port conflict**
   ```bash
   npx expo start --clear --port 8082
   ```

2. **TypeScript errors**
   ```bash
   npx tsc --noEmit
   ```

3. **Package version conflicts**
   ```bash
   npm install
   npx expo install --fix
   ```

4. **Clear cache**
   ```bash
   npx expo start --clear
   ```

## 📱 Testing

### Running Tests
```bash
npm test
```

### Testing on Physical Device
1. Install Expo Go from App Store/Play Store
2. Scan QR code from `npx expo start`
3. Test all features thoroughly

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Seth724** - [GitHub Profile](https://github.com/Seth724)

## 🙏 Acknowledgments

- React Native community for excellent documentation
- Expo team for simplifying mobile development
- Material Design for UI inspiration
- Open source contributors

---

*Built with ❤️ using React Native and Expo*