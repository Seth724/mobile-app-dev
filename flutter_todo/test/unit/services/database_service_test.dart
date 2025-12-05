import 'package:flutter_test/flutter_test.dart';
import 'package:sqflite_common_ffi/sqflite_ffi.dart';
import 'package:flutter_todo/services/database_service.dart';
import 'package:flutter_todo/models/todo.dart';

void main() {
  group('Database Service Tests', () {
    late DatabaseService databaseService;

    setUpAll(() {
      // Initialize FFI for testing
      sqfliteFfiInit();
      databaseFactory = databaseFactoryFfi;
    });

    setUp(() {
      databaseService = DatabaseService();
    });

    tearDown(() async {
      // Clean up database after each test
      final db = await databaseService.database;
      await db.delete('todos');
    });

    test('should create and retrieve a todo', () async {
      // Arrange
      final todo = Todo(
        id: 1,
        title: 'Test Todo',
        description: 'Test Description',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.medium,
      );

      // Act
      await databaseService.insertTodo(todo);
      final todos = await databaseService.getAllTodos();

      // Assert
      expect(todos.length, equals(1));
      expect(todos.first.title, equals('Test Todo'));
      expect(todos.first.description, equals('Test Description'));
      expect(todos.first.isCompleted, isFalse);
      expect(todos.first.priority, equals(Priority.medium));
    });

    test('should update a todo', () async {
      // Arrange
      final todo = Todo(
        id: 1,
        title: 'Original Title',
        description: 'Original Description',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.low,
      );

      await databaseService.insertTodo(todo);

      final updatedTodo = todo.copyWith(
        title: 'Updated Title',
        isCompleted: true,
        priority: Priority.high,
      );

      // Act
      await databaseService.updateTodo(updatedTodo);
      final todos = await databaseService.getAllTodos();

      // Assert
      expect(todos.length, equals(1));
      expect(todos.first.title, equals('Updated Title'));
      expect(todos.first.isCompleted, isTrue);
      expect(todos.first.priority, equals(Priority.high));
    });

    test('should delete a todo', () async {
      // Arrange
      final todo1 = Todo(
        id: 1,
        title: 'Todo 1',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.low,
      );

      final todo2 = Todo(
        id: 2,
        title: 'Todo 2',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.medium,
      );

      await databaseService.insertTodo(todo1);
      await databaseService.insertTodo(todo2);

      // Act
      await databaseService.deleteTodo(1);
      final todos = await databaseService.getAllTodos();

      // Assert
      expect(todos.length, equals(1));
      expect(todos.first.id, equals(2));
      expect(todos.first.title, equals('Todo 2'));
    });

    test('should handle empty database', () async {
      // Act
      final todos = await databaseService.getAllTodos();

      // Assert
      expect(todos, isEmpty);
    });

    test('should filter todos by completion status', () async {
      // Arrange
      final completedTodo = Todo(
        id: 1,
        title: 'Completed Todo',
        isCompleted: true,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.low,
      );

      final incompleteTodo = Todo(
        id: 2,
        title: 'Incomplete Todo',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.medium,
      );

      await databaseService.insertTodo(completedTodo);
      await databaseService.insertTodo(incompleteTodo);

      // Act
      final completedTodos = await databaseService.getTodosByStatus(true);
      final incompleteTodos = await databaseService.getTodosByStatus(false);

      // Assert
      expect(completedTodos.length, equals(1));
      expect(completedTodos.first.title, equals('Completed Todo'));
      expect(incompleteTodos.length, equals(1));
      expect(incompleteTodos.first.title, equals('Incomplete Todo'));
    });

    test('should filter todos by priority', () async {
      // Arrange
      final highPriorityTodo = Todo(
        id: 1,
        title: 'High Priority',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.high,
      );

      final lowPriorityTodo = Todo(
        id: 2,
        title: 'Low Priority',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.low,
      );

      await databaseService.insertTodo(highPriorityTodo);
      await databaseService.insertTodo(lowPriorityTodo);

      // Act
      final highPriorityTodos = await databaseService.getTodosByPriority(Priority.high);
      final lowPriorityTodos = await databaseService.getTodosByPriority(Priority.low);

      // Assert
      expect(highPriorityTodos.length, equals(1));
      expect(highPriorityTodos.first.title, equals('High Priority'));
      expect(lowPriorityTodos.length, equals(1));
      expect(lowPriorityTodos.first.title, equals('Low Priority'));
    });

    test('should handle due dates correctly', () async {
      // Arrange
      final dueDate = DateTime.now().add(const Duration(days: 7));
      final todo = Todo(
        id: 1,
        title: 'Todo with Due Date',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.medium,
        dueDate: dueDate,
      );

      // Act
      await databaseService.insertTodo(todo);
      final todos = await databaseService.getAllTodos();

      // Assert
      expect(todos.first.dueDate, isNotNull);
      expect(todos.first.dueDate!.day, equals(dueDate.day));
      expect(todos.first.dueDate!.month, equals(dueDate.month));
      expect(todos.first.dueDate!.year, equals(dueDate.year));
    });

    test('should delete completed todos', () async {
      // Arrange
      final completedTodo1 = Todo(
        id: 1,
        title: 'Completed 1',
        isCompleted: true,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.low,
      );

      final completedTodo2 = Todo(
        id: 2,
        title: 'Completed 2',
        isCompleted: true,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.medium,
      );

      final incompleteTodo = Todo(
        id: 3,
        title: 'Incomplete',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.high,
      );

      await databaseService.insertTodo(completedTodo1);
      await databaseService.insertTodo(completedTodo2);
      await databaseService.insertTodo(incompleteTodo);

      // Act
      await databaseService.deleteCompletedTodos();
      final remainingTodos = await databaseService.getAllTodos();

      // Assert
      expect(remainingTodos.length, equals(1));
      expect(remainingTodos.first.title, equals('Incomplete'));
      expect(remainingTodos.first.isCompleted, isFalse);
    });
  });
}