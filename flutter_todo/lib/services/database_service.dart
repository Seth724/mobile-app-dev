import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';
import '../models/todo.dart';

/// Database service for managing SQLite operations
/// Handles all CRUD operations for todo items
class DatabaseService {
  static final DatabaseService _instance = DatabaseService._internal();
  factory DatabaseService() => _instance;
  DatabaseService._internal();

  static Database? _database;

  /// Gets the database instance, initializing if necessary
  Future<Database> get database async {
    if (_database != null) return _database!;
    _database = await _initDatabase();
    return _database!;
  }

  /// Initializes the SQLite database
  Future<Database> _initDatabase() async {
    String path = join(await getDatabasesPath(), 'todos.db');
    
    return await openDatabase(
      path,
      version: 2, // Incremented version for schema updates
      onCreate: _createDatabase,
      onUpgrade: _upgradeDatabase,
    );
  }

  /// Creates the database schema
  Future<void> _createDatabase(Database db, int version) async {
    await db.execute(
      '''
      CREATE TABLE todos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        isCompleted INTEGER NOT NULL,
        createdAt INTEGER NOT NULL,
        updatedAt INTEGER NOT NULL,
        priority INTEGER NOT NULL DEFAULT 1,
        dueDate INTEGER,
        tags TEXT,
        categoryId TEXT
      )
      ''',
    );

    await db.execute(
      '''
      CREATE TABLE categories(
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        color INTEGER NOT NULL,
        icon TEXT,
        createdAt INTEGER NOT NULL
      )
      ''',
    );

    // Insert default categories
    await _insertDefaultCategories(db);
  }

  /// Handles database schema upgrades
  Future<void> _upgradeDatabase(Database db, int oldVersion, int newVersion) async {
    if (oldVersion < 2) {
      // Add new columns for enhanced features
      try {
        await db.execute('ALTER TABLE todos ADD COLUMN dueDate INTEGER');
        await db.execute('ALTER TABLE todos ADD COLUMN tags TEXT');
        await db.execute('ALTER TABLE todos ADD COLUMN categoryId TEXT');
        
        // Create categories table
        await db.execute(
          '''
          CREATE TABLE categories(
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            color INTEGER NOT NULL,
            icon TEXT,
            createdAt INTEGER NOT NULL
          )
          ''',
        );
        
        await _insertDefaultCategories(db);
      } catch (e) {
        print('Error upgrading database: $e');
      }
    }
  }

  /// Inserts default categories
  Future<void> _insertDefaultCategories(Database db) async {
    final defaultCategories = [
      {
        'id': 'work',
        'name': 'Work',
        'color': 0xFF2196F3,
        'icon': 'work',
        'createdAt': DateTime.now().millisecondsSinceEpoch,
      },
      {
        'id': 'personal',
        'name': 'Personal',
        'color': 0xFF4CAF50,
        'icon': 'person',
        'createdAt': DateTime.now().millisecondsSinceEpoch,
      },
      {
        'id': 'shopping',
        'name': 'Shopping',
        'color': 0xFFFF9800,
        'icon': 'shopping_cart',
        'createdAt': DateTime.now().millisecondsSinceEpoch,
      },
    ];

    for (var category in defaultCategories) {
      await db.insert('categories', category);
    }
  }

  // CRUD Operations for Todos

  /// Inserts a new todo into the database
  Future<int> insertTodo(Todo todo) async {
    final db = await database;
    return await db.insert('todos', todo.toMap());
  }

  /// Retrieves all todos from the database
  Future<List<Todo>> getAllTodos() async {
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query(
      'todos',
      orderBy: 'createdAt DESC',
    );

    return List.generate(maps.length, (i) => Todo.fromMap(maps[i]));
  }

  /// Retrieves todos by completion status
  Future<List<Todo>> getTodosByStatus(bool isCompleted) async {
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query(
      'todos',
      where: 'isCompleted = ?',
      whereArgs: [isCompleted ? 1 : 0],
      orderBy: 'createdAt DESC',
    );

    return List.generate(maps.length, (i) => Todo.fromMap(maps[i]));
  }

  /// Retrieves todos by priority
  Future<List<Todo>> getTodosByPriority(Priority priority) async {
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query(
      'todos',
      where: 'priority = ?',
      whereArgs: [priority.index],
      orderBy: 'createdAt DESC',
    );

    return List.generate(maps.length, (i) => Todo.fromMap(maps[i]));
  }

  /// Searches todos by title or description
  Future<List<Todo>> searchTodos(String query) async {
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query(
      'todos',
      where: 'title LIKE ? OR description LIKE ?',
      whereArgs: ['%$query%', '%$query%'],
      orderBy: 'createdAt DESC',
    );

    return List.generate(maps.length, (i) => Todo.fromMap(maps[i]));
  }

  /// Updates an existing todo
  Future<int> updateTodo(Todo todo) async {
    final db = await database;
    return await db.update(
      'todos',
      todo.toMap(),
      where: 'id = ?',
      whereArgs: [todo.id],
    );
  }

  /// Deletes a todo by ID
  Future<int> deleteTodo(int id) async {
    final db = await database;
    return await db.delete(
      'todos',
      where: 'id = ?',
      whereArgs: [id],
    );
  }

  /// Deletes all completed todos
  Future<int> deleteCompletedTodos() async {
    final db = await database;
    return await db.delete(
      'todos',
      where: 'isCompleted = ?',
      whereArgs: [1],
    );
  }

  /// Gets statistics about todos
  Future<Map<String, int>> getTodoStats() async {
    final db = await database;
    
    final totalResult = await db.rawQuery('SELECT COUNT(*) as count FROM todos');
    final completedResult = await db.rawQuery('SELECT COUNT(*) as count FROM todos WHERE isCompleted = 1');
    final overdueResult = await db.rawQuery(
      'SELECT COUNT(*) as count FROM todos WHERE dueDate IS NOT NULL AND dueDate < ? AND isCompleted = 0',
      [DateTime.now().millisecondsSinceEpoch],
    );
    
    return {
      'total': totalResult.first['count'] as int,
      'completed': completedResult.first['count'] as int,
      'pending': (totalResult.first['count'] as int) - (completedResult.first['count'] as int),
      'overdue': overdueResult.first['count'] as int,
    };
  }

  /// Closes the database connection
  Future<void> close() async {
    final db = await database;
    await db.close();
  }
}