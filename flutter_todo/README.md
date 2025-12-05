# Flutter Todo App 🎯

A comprehensive todo application built with Flutter using modern architecture patterns, state management with Provider, SQLite database persistence, and Material Design 3. This app demonstrates industry-standard mobile development practices with a beautiful, intuitive user interface.

## 🚀 Features

### Core Functionality
- ✅ **Complete CRUD Operations** - Create, Read, Update, Delete todos
- 🎯 **Priority Management** - Three priority levels (High, Medium, Low) with visual indicators
- 📅 **Due Date Support** - Set and track task deadlines with smart notifications
- 🔍 **Advanced Search & Filter** - Real-time search and multi-criteria filtering
- 📊 **Statistics Dashboard** - Comprehensive analytics and progress tracking
- 💾 **SQLite Database** - Robust local data persistence
- 🎨 **Material Design 3** - Modern, adaptive UI following Google's design guidelines
- 🌟 **Animations** - Smooth transitions and micro-interactions

### Technical Features
- 🏗️ **Clean Architecture** - Separation of concerns with proper layering
- 📦 **Provider State Management** - Reactive state management with ChangeNotifier
- 🗄️ **SQLite Integration** - Local database with proper migrations
- 🎭 **Custom Widgets** - Reusable, composable UI components
- 🎨 **Material 3 Theming** - Dynamic color schemes and modern styling
- 📱 **Responsive Design** - Adaptive layouts for different screen sizes
- ⚡ **Performance Optimized** - Efficient rendering and memory management

## 🛠️ Technology Stack

- **Flutter** 3.24+ - Google's UI toolkit for mobile development
- **Dart** 3.5+ - Programming language optimized for UI development
- **Provider** - State management solution
- **SQLite** - Local database for data persistence
- **sqflite** - Flutter SQLite plugin
- **Google Fonts** - Typography with custom fonts
- **Material Design 3** - Modern design system
- **Staggered Animations** - Advanced animation library

## 📋 Prerequisites

Before running this application, make sure you have:

- **Flutter SDK** (3.24 or higher)
- **Dart SDK** (3.5 or higher)
- **Android Studio** / **VS Code** with Flutter extensions
- **Android SDK** (for Android development)
- **Xcode** (for iOS development on macOS)
- **Git** for version control

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Seth724/mobile-app-dev.git
cd mobile-app-dev/flutter_todo
```

### 2. Install Flutter Dependencies
```bash
flutter pub get
```

### 3. Verify Flutter Installation
```bash
flutter doctor
```

### 4. Run the Application

#### On Android Device/Emulator
```bash
flutter run
```

#### On iOS Simulator (macOS only)
```bash
flutter run -d ios
```

#### On Specific Device
```bash
flutter devices
flutter run -d <device_id>
```

## 📁 Project Structure

```
flutter_todo/
├── lib/                          # Main source code directory
│   ├── main.dart                # Application entry point
│   ├── models/                  # Data models and entities
│   │   └── todo.dart           # Todo model with Priority enum
│   ├── services/                # Business logic and data services
│   │   └── database_service.dart # SQLite database operations
│   ├── providers/               # State management providers
│   │   └── todo_provider.dart   # Global todo state management
│   ├── screens/                 # Screen/page components
│   │   ├── home_screen.dart     # Main todo list screen
│   │   └── stats_screen.dart    # Analytics and statistics screen
│   └── widgets/                 # Reusable UI components
│       ├── add_todo_dialog.dart # Dialog for adding new todos
│       ├── todo_card.dart       # Individual todo item widget
│       ├── priority_chip.dart   # Priority indicator widget
│       ├── filter_chip_bar.dart # Filter selection widget
│       ├── todo_stats_card.dart # Statistics display widget
│       └── empty_state.dart     # Empty state placeholder
├── android/                     # Android-specific configurations
├── ios/                        # iOS-specific configurations
├── test/                       # Unit and widget tests
├── pubspec.yaml               # Dependencies and assets
└── README.md                  # This file
```

## 📝 File Explanations

### Core Application Files

#### `lib/main.dart`
- **Purpose**: Application entry point and configuration
- **What it does**:
  - Initializes Flutter application with Material Design 3 theme
  - Sets up Provider for state management
  - Configures app-wide theme including color schemes and typography
  - Defines navigation structure with bottom navigation bar
  - Ensures proper initialization of services before app starts

#### `lib/models/todo.dart`
- **Purpose**: Data model defining todo structure and priority system
- **What it does**:
  - Defines `Todo` class with all necessary properties (id, text, completed, priority, dates)
  - Implements `Priority` enum with High, Medium, Low levels
  - Provides JSON serialization methods (`toMap()`, `fromMap()`)
  - Includes utility methods for data conversion and validation
  - Defines color and display mappings for priority levels

#### `lib/services/database_service.dart`
- **Purpose**: SQLite database operations and data persistence layer
- **What it does**:
  - Manages SQLite database connection and initialization
  - Creates and maintains database schema with proper indexing
  - Implements all CRUD operations (Create, Read, Update, Delete)
  - Handles database migrations and version management
  - Provides transaction support for data integrity
  - Includes error handling and logging for database operations

#### `lib/providers/todo_provider.dart`
- **Purpose**: State management using Provider pattern with ChangeNotifier
- **What it does**:
  - Extends `ChangeNotifier` for reactive state management
  - Manages global todo list and filtering states
  - Provides methods for all todo operations (add, update, delete, toggle)
  - Handles search and filter functionality
  - Manages loading states and error handling
  - Notifies UI components of state changes for automatic rebuilds

### Screen Components

#### `lib/screens/home_screen.dart`
- **Purpose**: Main application screen displaying todo list and management interface
- **What it does**:
  - Displays app bar with title and action buttons
  - Shows statistics overview with completion metrics
  - Renders search bar for real-time todo filtering
  - Displays filter chips for priority and status filtering
  - Lists all todos using `TodoCard` widgets with smooth animations
  - Handles floating action button for adding new todos
  - Manages pull-to-refresh functionality
  - Shows empty state when no todos match current filters

#### `lib/screens/stats_screen.dart`
- **Purpose**: Analytics and statistics dashboard for todo insights
- **What it does**:
  - Calculates and displays comprehensive todo statistics
  - Shows completion rate with progress indicators
  - Displays priority distribution with visual charts
  - Provides insights and recommendations based on user patterns
  - Includes interactive elements for deeper data exploration
  - Implements real-time updates when todo data changes
  - Shows historical trends and productivity metrics

### Widget Components

#### `lib/widgets/todo_card.dart`
- **Purpose**: Individual todo item representation with interactive elements
- **What it does**:
  - Displays todo text with proper typography and overflow handling
  - Shows priority indicator with appropriate color coding
  - Displays due date with overdue status highlighting
  - Handles completion toggle with smooth animations
  - Provides swipe actions for quick operations
  - Shows edit and delete buttons with confirmation dialogs
  - Implements hero animations for seamless transitions
  - Adapts styling based on completion status

#### `lib/widgets/add_todo_dialog.dart`
- **Purpose**: Modal dialog for creating new todos with form validation
- **What it does**:
  - Provides text input with character counting and validation
  - Includes priority selection with visual feedback
  - Offers due date picker with calendar interface
  - Validates input data before submission
  - Handles form submission with error states
  - Includes helpful hints and examples for users
  - Implements keyboard handling and focus management

#### `lib/widgets/priority_chip.dart`
- **Purpose**: Visual indicator for todo priority levels
- **What it does**:
  - Displays priority level with appropriate color coding
  - Provides consistent styling across the application
  - Handles different sizes and contexts (list view, dialog, etc.)
  - Includes accessibility features like semantic labels
  - Supports interactive mode for priority selection
  - Implements smooth transitions between priority states

#### `lib/widgets/filter_chip_bar.dart`
- **Purpose**: Horizontal scrollable filter interface
- **What it does**:
  - Displays filter options as interactive chips
  - Handles multiple filter selection with visual feedback
  - Shows active filter count and clear all option
  - Implements smooth scrolling for overflow handling
  - Provides haptic feedback for user interactions
  - Updates provider state when filters change

#### `lib/widgets/todo_stats_card.dart`
- **Purpose**: Statistics display component for metrics visualization
- **What it does**:
  - Shows key metrics like total, completed, and pending todos
  - Displays completion percentage with progress animations
  - Includes priority breakdown with color-coded indicators
  - Provides interactive elements for detailed views
  - Implements loading states for data fetching
  - Adapts layout based on available screen space

#### `lib/widgets/empty_state.dart`
- **Purpose**: Placeholder component when no todos are available
- **What it does**:
  - Displays contextual messages based on current filter state
  - Provides helpful onboarding information for new users
  - Includes attractive illustrations or icons
  - Offers quick action buttons for common tasks
  - Shows different content based on whether filters are active
  - Implements fade-in animations for smooth appearance

## 🎯 Usage Guide

### Adding a New Todo
1. Tap the floating "+" button
2. Enter your task description in the dialog
3. Select priority level (High, Medium, Low)
4. Optionally set a due date using the date picker
5. Tap "Add" to save your todo

### Managing Todos
- **Complete**: Tap the checkbox to mark as complete/incomplete
- **Edit**: Tap on the todo card to edit details
- **Delete**: Swipe left or use the delete button
- **Priority**: Color-coded indicators show priority levels

### Filtering and Search
- Use the search bar to find specific todos by text
- Tap filter chips to view todos by priority or completion status
- Combine search and filters for precise results
- Clear all filters using the "X" button

### Viewing Statistics
- Access the stats screen from the bottom navigation
- View completion rates, priority breakdowns, and trends
- Get insights about your productivity patterns

## 🎨 Customization

### Modifying Theme Colors
Edit the theme in `lib/main.dart`:
```dart
theme: ThemeData(
  useMaterial3: true,
  colorScheme: ColorScheme.fromSeed(
    seedColor: Colors.blue, // Change this color
  ),
),
```

### Customizing Priority Colors
Modify priority colors in `lib/models/todo.dart`:
```dart
Color get priorityColor {
  switch (this) {
    case Priority.high: return Colors.red;      // High priority
    case Priority.medium: return Colors.orange;  // Medium priority
    case Priority.low: return Colors.green;     // Low priority
  }
}
```

## 🗄️ Database Structure

### Todo Table Schema
```sql
CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL,
  completed INTEGER NOT NULL,      -- 0 for false, 1 for true
  priority INTEGER NOT NULL,       -- 0: Low, 1: Medium, 2: High
  dueDate TEXT,                   -- ISO 8601 format, nullable
  createdAt TEXT NOT NULL         -- ISO 8601 format
);
```

## 🚀 Building for Production

### Android APK
```bash
flutter build apk --release
```

### Android App Bundle (recommended for Play Store)
```bash
flutter build appbundle --release
```

### iOS (macOS only)
```bash
flutter build ios --release
```

## 🧪 Testing

### Running All Tests
```bash
flutter test
```

### Widget Testing
```bash
flutter test test/widget/
```

## 🐛 Troubleshooting

### Common Issues

1. **Database connection issues**
   ```bash
   flutter clean
   flutter pub get
   ```

2. **Build failures**
   ```bash
   flutter clean
   flutter pub get
   flutter pub deps
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Seth724** - [GitHub Profile](https://github.com/Seth724)

---

*Built with 💙 using Flutter and Material Design 3*
