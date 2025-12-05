# Database Storage Solutions Documentation

## Overview

This document explains the database storage choices made for both the Flutter and React Native todo applications, including the rationale behind each choice and the commands used for installation and setup.

## Flutter App - SQLite Database

### 📊 Database Choice: SQLite with sqflite

**Why SQLite?**
- **Local Storage**: Perfect for mobile apps that need offline functionality
- **Performance**: Fast queries and efficient for small to medium datasets
- **Reliability**: ACID-compliant, ensuring data integrity
- **Cross-Platform**: Works on both Android and iOS
- **Schema Structure**: Supports complex relationships and data types
- **Migration Support**: Easy database schema updates

### 🛠️ Installation Commands

```bash
# Navigate to Flutter project directory
cd flutter_todo

# Add sqflite and path dependencies
flutter pub add sqflite
flutter pub add path

# Install dependencies
flutter pub get
```

### 📋 Database Schema

```sql
CREATE TABLE todos(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  isCompleted INTEGER NOT NULL,      -- 0 for false, 1 for true
  createdAt INTEGER NOT NULL,        -- Unix timestamp
  updatedAt INTEGER NOT NULL,        -- Unix timestamp
  priority INTEGER NOT NULL DEFAULT 1, -- 0: Low, 1: Medium, 2: High
  dueDate INTEGER,                   -- Unix timestamp (nullable)
  tags TEXT,                         -- JSON string (nullable)
  categoryId TEXT                    -- Foreign key (nullable)
)
```

### 🔧 Key Features Implemented

1. **CRUD Operations**: Complete Create, Read, Update, Delete functionality
2. **Indexing**: Optimized queries with proper indexing
3. **Transactions**: Atomic operations for data integrity
4. **Migration Support**: Database versioning for schema updates
5. **Error Handling**: Comprehensive error management
6. **Query Optimization**: Efficient filtering and searching

### 📁 Database File Location

- **Android**: `/data/data/[package_name]/databases/todos.db`
- **iOS**: `Documents/todos.db`

## React Native App - AsyncStorage

### 📊 Database Choice: AsyncStorage

**Why AsyncStorage?**
- **Simplicity**: Easy to implement for small datasets
- **React Native Native**: Built specifically for React Native apps
- **JSON Storage**: Perfect for JavaScript objects
- **Async Operations**: Non-blocking operations
- **Cross-Platform**: Works on Android, iOS, and web
- **No Setup Required**: No complex database setup needed

### 🛠️ Installation Commands

```bash
# Navigate to React Native project directory
cd react_native_todo

# Install AsyncStorage
npm install @react-native-async-storage/async-storage

# For Expo projects (automatically linked)
expo install @react-native-async-storage/async-storage

# For React Native CLI (manual linking may be required)
npx react-native link @react-native-async-storage/async-storage
```

### 📋 Data Structure

```typescript
interface Todo {
  id: string;                    // Unique identifier
  text: string;                  // Todo description
  completed: boolean;            // Completion status
  priority: Priority;            // Priority enum (HIGH, MEDIUM, LOW)
  createdAt: Date;              // Creation timestamp
  dueDate?: Date;               // Optional due date
}

enum Priority {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW'
}
```

### 🔧 Storage Implementation

```typescript
// Storage key
const STORAGE_KEY = '@todo_app_todos';

// Data is stored as JSON string
const todos = [
  {
    "id": "1703123456789_abc123",
    "text": "Buy groceries",
    "completed": false,
    "priority": "MEDIUM",
    "createdAt": "2023-12-21T10:30:00.000Z",
    "dueDate": "2023-12-22T18:00:00.000Z"
  }
];
```

### 📁 Storage Location

- **Android**: SharedPreferences
- **iOS**: NSUserDefaults
- **Web**: localStorage

## Database Comparison

| Feature | SQLite (Flutter) | AsyncStorage (React Native) |
|---------|------------------|----------------------------|
| **Data Type** | Relational Database | Key-Value Store |
| **Complex Queries** | ✅ SQL queries | ❌ Manual filtering |
| **Relationships** | ✅ Foreign keys, joins | ❌ Manual management |
| **Performance** | ✅ Optimized for large datasets | ⚠️ Good for small datasets |
| **Storage Size** | ✅ No practical limit | ⚠️ Limited by device storage |
| **Offline Support** | ✅ Full offline functionality | ✅ Full offline functionality |
| **Backup/Export** | ✅ Database file export | ⚠️ JSON export required |
| **Migration** | ✅ Built-in schema migration | ❌ Manual data transformation |
| **Setup Complexity** | ⚠️ Moderate setup | ✅ Simple setup |

## Installation Commands Summary

### Flutter App Setup

```bash
# 1. Navigate to project
cd flutter_todo

# 2. Add dependencies
flutter pub add sqflite path provider

# 3. Install dependencies
flutter pub get

# 4. Add testing dependencies
flutter pub add --dev sqflite_common_ffi mockito build_runner integration_test

# 5. Generate mocks (for testing)
dart run build_runner build
```

### React Native App Setup

```bash
# 1. Navigate to project
cd react_native_todo

# 2. Install AsyncStorage
npm install @react-native-async-storage/async-storage

# 3. Install testing dependencies
npm install --save-dev @testing-library/react-native @testing-library/jest-native jest-expo detox

# 4. Install additional testing tools
npm install --save-dev @types/jest ts-jest

# 5. For React Native CLI (if not using Expo)
npx react-native link @react-native-async-storage/async-storage
```

## Performance Considerations

### SQLite (Flutter)

**Advantages:**
- Efficient for complex queries
- Built-in indexing and optimization
- Handles large datasets well
- ACID compliance

**Best Practices:**
```dart
// Use transactions for multiple operations
await db.transaction((txn) async {
  await txn.insert('todos', todo1.toMap());
  await txn.insert('todos', todo2.toMap());
});

// Use prepared statements
await db.query('todos', where: 'priority = ?', whereArgs: [priority]);

// Create indexes for frequently queried columns
await db.execute('CREATE INDEX idx_priority ON todos(priority)');
```

### AsyncStorage (React Native)

**Advantages:**
- Simple API
- Fast for small datasets
- No setup required

**Best Practices:**
```typescript
// Batch operations when possible
const todos = await todoService.getAllTodos();
const updatedTodos = todos.map(todo => ({ ...todo, updated: true }));
await todoService.saveTodos(updatedTodos);

// Use try-catch for error handling
try {
  await AsyncStorage.setItem(key, value);
} catch (error) {
  console.error('Storage error:', error);
}
```

## Data Migration and Backup

### Flutter SQLite Migration

```dart
Future<void> _upgradeDatabase(Database db, int oldVersion, int newVersion) async {
  if (oldVersion < 2) {
    await db.execute('ALTER TABLE todos ADD COLUMN tags TEXT');
  }
  if (oldVersion < 3) {
    await db.execute('CREATE INDEX idx_created_at ON todos(createdAt)');
  }
}
```

### React Native Data Migration

```typescript
const migrateData = async () => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  if (data) {
    const todos = JSON.parse(data);
    // Apply migrations
    const migratedTodos = todos.map(todo => ({
      ...todo,
      newField: 'defaultValue'
    }));
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(migratedTodos));
  }
};
```

## Security Considerations

### SQLite
- Data stored in private app directory
- No network access required
- Can be encrypted with plugins like `sqlcipher`

### AsyncStorage
- Data stored in secure app sandbox
- Consider encryption for sensitive data
- Automatic backup exclusion on iOS

## Conclusion

Both storage solutions are appropriate for their respective use cases:

- **SQLite** is ideal for the Flutter app due to its robust feature set, perfect for complex todo management
- **AsyncStorage** is perfect for the React Native app's simpler data structure and rapid development needs

The choice depends on:
- Application complexity
- Data relationships
- Performance requirements
- Development timeline
- Team expertise