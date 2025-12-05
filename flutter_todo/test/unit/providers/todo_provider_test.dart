import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:mockito/mockito.dart';
import 'package:mockito/annotations.dart';
import 'package:flutter_todo/providers/todo_provider.dart';
import 'package:flutter_todo/services/database_service.dart';
import 'package:flutter_todo/models/todo.dart';

import 'todo_provider_test.mocks.dart';

@GenerateMocks([DatabaseService])
void main() {
  group('TodoProvider Tests', () {
    late MockDatabaseService mockDatabaseService;
    late TodoProvider todoProvider;

    setUp(() {
      mockDatabaseService = MockDatabaseService();
      todoProvider = TodoProvider();
      // Inject mock database service
      todoProvider.databaseService = mockDatabaseService;
    });

    test('should initialize with empty todo list', () {
      expect(todoProvider.todos, isEmpty);
      expect(todoProvider.currentFilter, equals(TodoFilter.all));
      expect(todoProvider.priorityFilter, isNull);
      expect(todoProvider.searchQuery, isEmpty);
      expect(todoProvider.isLoading, isFalse);
    });

    test('should load todos from database', () async {
      // Arrange
      final mockTodos = [
        Todo(
          id: 1,
          title: 'Test Todo 1',
          isCompleted: false,
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
          priority: Priority.medium,
        ),
        Todo(
          id: 2,
          title: 'Test Todo 2',
          isCompleted: true,
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
          priority: Priority.high,
        ),
      ];

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => mockTodos);

      // Act
      await todoProvider.loadTodos();

      // Assert
      expect(todoProvider.todos.length, equals(2));
      expect(todoProvider.todos[0].title, equals('Test Todo 1'));
      expect(todoProvider.todos[1].title, equals('Test Todo 2'));
      verify(mockDatabaseService.getAllTodos()).called(1);
    });

    test('should add new todo', () async {
      // Arrange
      final newTodo = Todo(
        id: 1,
        title: 'New Todo',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.low,
      );

      when(mockDatabaseService.insertTodo(any)).thenAnswer((_) async {});
      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [newTodo]);

      // Act
      await todoProvider.addTodo(newTodo);

      // Assert
      expect(todoProvider.todos.length, equals(1));
      expect(todoProvider.todos.first.title, equals('New Todo'));
      verify(mockDatabaseService.insertTodo(any)).called(1);
    });

    test('should update existing todo', () async {
      // Arrange
      final originalTodo = Todo(
        id: 1,
        title: 'Original Todo',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.low,
      );

      final updatedTodo = originalTodo.copyWith(
        title: 'Updated Todo',
        isCompleted: true,
      );

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [originalTodo]);
      await todoProvider.loadTodos();

      when(mockDatabaseService.updateTodo(any)).thenAnswer((_) async {});
      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [updatedTodo]);

      // Act
      await todoProvider.updateTodo(updatedTodo);

      // Assert
      expect(todoProvider.todos.first.title, equals('Updated Todo'));
      expect(todoProvider.todos.first.isCompleted, isTrue);
      verify(mockDatabaseService.updateTodo(any)).called(1);
    });

    test('should delete todo', () async {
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

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [todo1, todo2]);
      await todoProvider.loadTodos();

      when(mockDatabaseService.deleteTodo(1)).thenAnswer((_) async {});
      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [todo2]);

      // Act
      await todoProvider.deleteTodo(todo1);

      // Assert
      expect(todoProvider.todos.length, equals(1));
      expect(todoProvider.todos.first.id, equals(2));
      verify(mockDatabaseService.deleteTodo(1)).called(1);
    });

    test('should toggle todo completion status', () async {
      // Arrange
      final todo = Todo(
        id: 1,
        title: 'Test Todo',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.medium,
      );

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [todo]);
      await todoProvider.loadTodos();

      final toggledTodo = todo.copyWith(isCompleted: true);
      when(mockDatabaseService.updateTodo(any)).thenAnswer((_) async {});
      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [toggledTodo]);

      // Act
      await todoProvider.toggleTodoComplete(todo);

      // Assert
      expect(todoProvider.todos.first.isCompleted, isTrue);
      verify(mockDatabaseService.updateTodo(any)).called(1);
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

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [completedTodo, incompleteTodo]);
      await todoProvider.loadTodos();

      // Act - Filter for completed todos
      todoProvider.setFilter(TodoFilter.completed);

      // Assert
      expect(todoProvider.filteredTodos.length, equals(1));
      expect(todoProvider.filteredTodos.first.isCompleted, isTrue);

      // Act - Filter for incomplete todos
      todoProvider.setFilter(TodoFilter.active);

      // Assert
      expect(todoProvider.filteredTodos.length, equals(1));
      expect(todoProvider.filteredTodos.first.isCompleted, isFalse);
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

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [highPriorityTodo, lowPriorityTodo]);
      await todoProvider.loadTodos();

      // Act
      todoProvider.setPriorityFilter(Priority.high);

      // Assert
      expect(todoProvider.filteredTodos.length, equals(1));
      expect(todoProvider.filteredTodos.first.priority, equals(Priority.high));
    });

    test('should search todos by text', () async {
      // Arrange
      final todo1 = Todo(
        id: 1,
        title: 'Buy groceries',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.medium,
      );

      final todo2 = Todo(
        id: 2,
        title: 'Complete project',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.high,
      );

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [todo1, todo2]);
      await todoProvider.loadTodos();

      // Act
      todoProvider.setSearchQuery('groceries');

      // Assert
      expect(todoProvider.filteredTodos.length, equals(1));
      expect(todoProvider.filteredTodos.first.title, equals('Buy groceries'));
    });

    test('should clear all filters', () async {
      // Arrange
      final todos = [
        Todo(
          id: 1,
          title: 'Test Todo',
          isCompleted: false,
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
          priority: Priority.high,
        ),
      ];

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => todos);
      await todoProvider.loadTodos();

      // Apply filters
      todoProvider.setFilter(TodoFilter.active);
      todoProvider.setPriorityFilter(Priority.high);
      todoProvider.setSearchQuery('test');

      // Act
      todoProvider.clearFilters();

      // Assert
      expect(todoProvider.currentFilter, equals(TodoFilter.all));
      expect(todoProvider.priorityFilter, isNull);
      expect(todoProvider.searchQuery, isEmpty);
    });

    test('should calculate statistics correctly', () async {
      // Arrange
      final todos = [
        Todo(
          id: 1,
          title: 'Completed Todo',
          isCompleted: true,
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
          priority: Priority.high,
        ),
        Todo(
          id: 2,
          title: 'Incomplete Todo 1',
          isCompleted: false,
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
          priority: Priority.medium,
        ),
        Todo(
          id: 3,
          title: 'Incomplete Todo 2',
          isCompleted: false,
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
          priority: Priority.low,
        ),
      ];

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => todos);
      await todoProvider.loadTodos();

      // Assert
      expect(todoProvider.totalTodos, equals(3));
      expect(todoProvider.completedTodos, equals(1));
      expect(todoProvider.activeTodos, equals(2));
      expect(todoProvider.completionPercentage, equals(1 / 3));
    });

    test('should delete completed todos', () async {
      // Arrange
      final incompleteTodo = Todo(
        id: 1,
        title: 'Incomplete',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.medium,
      );

      when(mockDatabaseService.getAllTodos()).thenAnswer((_) async => [incompleteTodo]);
      when(mockDatabaseService.deleteCompletedTodos()).thenAnswer((_) async {});

      // Act
      await todoProvider.deleteCompletedTodos();

      // Assert
      verify(mockDatabaseService.deleteCompletedTodos()).called(1);
      verify(mockDatabaseService.getAllTodos()).called(1);
    });
  });
}