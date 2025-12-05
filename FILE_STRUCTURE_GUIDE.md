# File Structure and Purpose Documentation

This document explains the purpose and functionality of each file and directory in both Flutter and React Native todo applications, providing developers with a clear understanding of the project architecture.

## 📁 Flutter Todo App Structure

```
flutter_todo/
├── android/                     # Android platform-specific files
├── ios/                        # iOS platform-specific files
├── lib/                        # Main Dart source code
├── test/                       # Test files
├── pubspec.yaml               # Dependencies and project configuration
└── README.md                  # Project documentation
```

### 📂 lib/ Directory (Main Source Code)

```
lib/
├── main.dart                   # Application entry point
├── models/                     # Data models
│   └── todo.dart              # Todo model and Priority enum
├── services/                   # Business logic and external services
│   └── database_service.dart  # SQLite database operations
├── providers/                  # State management
│   └── todo_provider.dart     # Global todo state with Provider
├── screens/                    # Screen/page components
│   ├── home_screen.dart       # Main todo list interface
│   ├── stats_screen.dart      # Analytics and statistics
│   └── add_edit_todo_screen.dart # Todo creation/editing form
└── widgets/                   # Reusable UI components
    ├── todo_item.dart         # Individual todo display
    ├── stats_card.dart        # Statistics display widget
    ├── filter_chip_bar.dart   # Filtering interface
    ├── search_bar_widget.dart # Search functionality
    ├── priority_chip.dart     # Priority indicator
    └── empty_state.dart       # Empty state placeholder
```

#### 🎯 Core Files Explained

**`lib/main.dart`**
- **Purpose**: Application bootstrapping and configuration
- **What it does**:
  - Sets up Material Design 3 theme with dynamic colors
  - Configures Provider for state management
  - Initializes the app with bottom navigation
  - Sets up global app-wide configurations

**`lib/models/todo.dart`**
- **Purpose**: Data structure definitions and business rules
- **What it does**:
  - Defines `Todo` class with all properties (id, title, description, priority, etc.)
  - Implements `Priority` enum (Low, Medium, High)
  - Provides JSON serialization (`toMap()`, `fromMap()`)
  - Includes utility methods for data validation and conversion
  - Defines color mappings for priority levels

**`lib/services/database_service.dart`**
- **Purpose**: Data persistence layer and database operations
- **What it does**:
  - Manages SQLite database connection and initialization
  - Implements CRUD operations (Create, Read, Update, Delete)
  - Handles database schema creation and migrations
  - Provides filtering and querying capabilities
  - Manages database transactions for data integrity
  - Implements error handling and logging

**`lib/providers/todo_provider.dart`**
- **Purpose**: Global state management using Provider pattern
- **What it does**:
  - Extends `ChangeNotifier` for reactive UI updates
  - Manages the global todo list and application state
  - Provides methods for all todo operations (add, update, delete, toggle)
  - Handles filtering (by status, priority) and search functionality
  - Manages loading states and error handling
  - Notifies UI components when state changes

**`lib/screens/home_screen.dart`**
- **Purpose**: Main application interface and navigation hub
- **What it does**:
  - Displays the primary todo list interface
  - Integrates statistics overview at the top
  - Manages search bar for real-time todo filtering
  - Hosts filter chips for quick categorization
  - Handles todo list rendering with smooth animations
  - Provides floating action button for quick todo addition
  - Manages pull-to-refresh functionality
  - Handles navigation to add/edit screens

**`lib/screens/stats_screen.dart`**
- **Purpose**: Analytics dashboard and productivity insights
- **What it does**:
  - Calculates and displays comprehensive todo statistics
  - Shows completion rates with visual progress indicators
  - Displays priority distribution with color-coded charts
  - Provides productivity insights and recommendations
  - Implements interactive elements for data exploration
  - Updates in real-time as todo data changes

**`lib/widgets/todo_item.dart`**
- **Purpose**: Individual todo representation and interaction
- **What it does**:
  - Displays todo content (title, description, due date)
  - Shows priority indicators with appropriate color coding
  - Handles completion toggle with smooth animations
  - Provides edit and delete actions with confirmation
  - Implements swipe gestures for quick actions
  - Adapts styling based on completion status
  - Includes accessibility features for screen readers

**`lib/widgets/filter_chip_bar.dart`**
- **Purpose**: Filtering interface for todo categorization
- **What it does**:
  - Displays interactive filter chips (All, Active, Completed)
  - Shows priority filter options (High, Medium, Low)
  - Implements horizontal scrolling to prevent overflow
  - Provides visual feedback for active filters
  - Includes clear all filters functionality
  - Updates provider state when filters change

### 📂 test/ Directory Structure

```
test/
├── unit/                      # Unit tests for isolated components
│   ├── models/
│   │   └── todo_test.dart    # Todo model testing
│   ├── services/
│   │   └── database_service_test.dart # Database operations testing
│   └── providers/
│       └── todo_provider_test.dart    # State management testing
├── widget/                    # Widget and UI component tests
│   ├── todo_item_test.dart   # Todo item widget testing
│   └── filter_chip_bar_test.dart    # Filter interface testing
└── integration/              # End-to-end integration tests
    └── app_integration_test.dart     # Full app workflow testing
```

## ⚛️ React Native Todo App Structure

```
react_native_todo/
├── src/                       # Main source code
├── android/                   # Android platform files
├── ios/                      # iOS platform files
├── __tests__/               # Test files
├── e2e/                     # End-to-end tests
├── package.json            # Dependencies and scripts
└── App.tsx                 # Root component
```

### 📂 src/ Directory Structure

```
src/
├── components/              # Reusable UI components
│   ├── TodoItem.tsx        # Individual todo item
│   ├── AddTodoModal.tsx    # New todo creation modal
│   ├── EditTodoModal.tsx   # Todo editing modal
│   ├── SearchBar.tsx       # Search input component
│   ├── FilterBar.tsx       # Filter chips component
│   └── EmptyState.tsx      # Empty state placeholder
├── context/                # React Context for state management
│   └── TodoContext.tsx     # Global state and actions
├── screens/                # Screen components
│   ├── HomeScreen.tsx      # Main todo list screen
│   └── StatsScreen.tsx     # Statistics dashboard
├── services/               # Business logic and data layer
│   └── todoService.ts      # AsyncStorage operations
└── types/                 # TypeScript type definitions
    └── Todo.ts            # Todo interfaces and enums
```

#### 🎯 Core Files Explained

**`App.tsx`**
- **Purpose**: Root application component and navigation setup
- **What it does**:
  - Configures React Navigation with bottom tab structure
  - Sets up TodoProvider for global state management
  - Defines tab icons, styling, and navigation behavior
  - Wraps the app in SafeAreaProvider for device compatibility
  - Handles app-wide initialization and error boundaries

**`src/context/TodoContext.tsx`**
- **Purpose**: Centralized state management using React Context API
- **What it does**:
  - Manages global todo state with useReducer hook
  - Provides actions for all CRUD operations
  - Handles filtering and search functionality
  - Manages loading states and error handling
  - Exposes custom hook `useTodos()` for component access
  - Implements optimistic updates for better UX

**`src/services/todoService.ts`**
- **Purpose**: Data persistence layer using AsyncStorage
- **What it does**:
  - Handles all AsyncStorage operations (save/load)
  - Implements CRUD operations for todos
  - Provides utility functions for todo management
  - Handles data serialization/deserialization
  - Manages error handling for storage operations
  - Implements data validation and sanitization

**`src/types/Todo.ts`**
- **Purpose**: TypeScript type definitions and utilities
- **What it does**:
  - Defines Todo interface and Priority enum
  - Provides utility functions for priority handling
  - Defines request/response interfaces
  - Includes color and label mapping functions
  - Implements type guards and validation functions

**`src/screens/HomeScreen.tsx`**
- **Purpose**: Main screen displaying todo list and management interface
- **What it does**:
  - Displays todo statistics overview
  - Renders search and filter components
  - Shows paginated todo list with TodoItem components
  - Handles pull-to-refresh functionality
  - Manages add todo modal visibility
  - Provides clear completed todos functionality

**`src/screens/StatsScreen.tsx`**
- **Purpose**: Analytics and statistics dashboard
- **What it does**:
  - Calculates and displays todo statistics
  - Shows completion progress with visual indicators
  - Displays priority breakdown with charts
  - Provides intelligent insights based on user data
  - Implements refresh functionality for real-time stats

**`src/components/TodoItem.tsx`**
- **Purpose**: Individual todo item representation
- **What it does**:
  - Displays todo text, priority, and due date
  - Handles completion toggle with animation
  - Shows edit and delete action buttons
  - Implements priority color coding
  - Handles overdue date highlighting
  - Includes swipe gesture support for quick actions

**`src/components/AddTodoModal.tsx`**
- **Purpose**: Modal form for creating new todos
- **What it does**:
  - Provides form inputs for todo creation
  - Handles priority selection with visual feedback
  - Manages due date selection with DateTimePicker
  - Validates input data before submission
  - Includes helpful tips and examples for users

**`src/components/SearchBar.tsx`**
- **Purpose**: Search input component with real-time filtering
- **What it does**:
  - Provides real-time search functionality
  - Includes search icon and clear button
  - Handles text input with proper styling
  - Updates global search filter state
  - Implements debounced search for performance

**`src/components/FilterBar.tsx`**
- **Purpose**: Filter chips for todo categorization
- **What it does**:
  - Provides filter buttons for different todo states
  - Handles priority-based filtering
  - Shows active filter states visually
  - Includes clear all filters functionality
  - Implements smooth animations and transitions

### 📂 __tests__/ Directory Structure

```
__tests__/
├── components/              # Component testing
│   └── TodoItem.test.tsx   # TodoItem component tests
├── context/                # Context testing
│   └── TodoContext.test.tsx # State management tests
├── services/               # Service testing
│   └── todoService.test.ts # AsyncStorage operations tests
└── e2e/                   # End-to-end testing
    └── todoApp.e2e.js     # Full application workflow tests
```

## 🔧 Configuration Files

### Flutter Configuration

**`pubspec.yaml`**
- **Purpose**: Dependency management and project configuration
- **Sections**:
  - `dependencies`: Runtime dependencies (provider, sqflite, etc.)
  - `dev_dependencies`: Development and testing tools
  - `flutter`: Asset declarations and Material Design settings

**`analysis_options.yaml`**
- **Purpose**: Dart code analysis rules and linting configuration
- **Features**: Code quality rules, style guidelines, error detection

### React Native Configuration

**`package.json`**
- **Purpose**: NPM dependency management and script definitions
- **Scripts**: Development, testing, and build commands
- **Dependencies**: Runtime libraries (React Navigation, AsyncStorage)
- **DevDependencies**: Testing frameworks and development tools

**`jest.config.json`**
- **Purpose**: Jest testing framework configuration
- **Settings**: Test patterns, coverage reports, mock configurations

**`.detoxrc.json`**
- **Purpose**: E2E testing configuration for Detox
- **Configurations**: iOS/Android simulator settings, build commands

## 🏗️ Architecture Patterns

### Flutter Architecture
- **Pattern**: Clean Architecture with Provider
- **Layers**: Presentation → Provider → Service → Data
- **Benefits**: Separation of concerns, testability, maintainability

### React Native Architecture
- **Pattern**: Component-based with Context API
- **Structure**: Components → Context → Services → Storage
- **Benefits**: Unidirectional data flow, component reusability

## 📚 Key Design Decisions

### State Management
- **Flutter**: Provider pattern for reactive state management
- **React Native**: Context API with useReducer for predictable updates

### Data Persistence
- **Flutter**: SQLite for robust, relational data storage
- **React Native**: AsyncStorage for simple, key-value storage

### UI Architecture
- **Flutter**: Widget composition with Material Design 3
- **React Native**: Component composition with custom styling

### Testing Strategy
- **Both Apps**: Three-tier testing (Unit → Integration → E2E)
- **Coverage**: Comprehensive testing for reliability and maintainability

This structure ensures both applications are maintainable, scalable, and follow industry best practices for mobile development.