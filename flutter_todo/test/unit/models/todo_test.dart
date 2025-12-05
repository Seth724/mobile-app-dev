import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_todo/models/todo.dart';

void main() {
  group('Todo Model Tests', () {
    test('should create a todo with required fields', () {
      // Arrange
      const title = 'Test Todo';
      const description = 'Test Description';
      const priority = Priority.high;

      // Act
      final todo = Todo(
        id: 1,
        title: title,
        description: description,
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: priority,
      );

      // Assert
      expect(todo.id, equals(1));
      expect(todo.title, equals(title));
      expect(todo.description, equals(description));
      expect(todo.isCompleted, isFalse);
      expect(todo.priority, equals(priority));
    });

    test('should convert todo to map correctly', () {
      // Arrange
      final now = DateTime.now();
      final todo = Todo(
        id: 1,
        title: 'Test Todo',
        description: 'Test Description',
        isCompleted: true,
        createdAt: now,
        updatedAt: now,
        priority: Priority.medium,
      );

      // Act
      final map = todo.toMap();

      // Assert
      expect(map['id'], equals('1'));
      expect(map['title'], equals('Test Todo'));
      expect(map['description'], equals('Test Description'));
      expect(map['isCompleted'], equals(1)); // SQLite stores as integer
      expect(map['priority'], equals(1)); // Medium priority index
    });

    test('should create todo from map correctly', () {
      // Arrange
      final map = {
        'id': 1,
        'title': 'Test Todo',
        'description': 'Test Description',
        'isCompleted': 1,
        'createdAt': DateTime.now().millisecondsSinceEpoch,
        'updatedAt': DateTime.now().millisecondsSinceEpoch,
        'priority': 2, // High priority
      };

      // Act
      final todo = Todo.fromMap(map);

      // Assert
      expect(todo.id, equals(1));
      expect(todo.title, equals('Test Todo'));
      expect(todo.description, equals('Test Description'));
      expect(todo.isCompleted, isTrue);
      expect(todo.priority, equals(Priority.high));
    });

    test('should handle priority enum correctly', () {
      // Test all priority levels
      expect(Priority.low.index, equals(0));
      expect(Priority.medium.index, equals(1));
      expect(Priority.high.index, equals(2));

      expect(Priority.low.displayName, equals('Low'));
      expect(Priority.medium.displayName, equals('Medium'));
      expect(Priority.high.displayName, equals('High'));
    });

    test('should handle priority colors correctly', () {
      // Test priority colors are not null
      expect(Priority.low.colorValue, isNotNull);
      expect(Priority.medium.colorValue, isNotNull);
      expect(Priority.high.colorValue, isNotNull);

      // Test colors are different
      expect(Priority.low.colorValue, isNot(equals(Priority.medium.colorValue)));
      expect(Priority.medium.colorValue, isNot(equals(Priority.high.colorValue)));
    });

    test('should handle optional fields correctly', () {
      // Arrange & Act
      final todo = Todo(
        id: 1,
        title: 'Test Todo',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.low,
        // description and dueDate are optional
      );

      // Assert
      expect(todo.description, isNull);
      expect(todo.dueDate, isNull);
    });

    test('should compare todos correctly', () {
      // Arrange
      final now = DateTime.now();
      final todo1 = Todo(
        id: 1,
        title: 'Test Todo',
        isCompleted: false,
        createdAt: now,
        updatedAt: now,
        priority: Priority.low,
      );

      final todo2 = Todo(
        id: 1,
        title: 'Test Todo',
        isCompleted: false,
        createdAt: now,
        updatedAt: now,
        priority: Priority.low,
      );

      final todo3 = Todo(
        id: 2,
        title: 'Different Todo',
        isCompleted: false,
        createdAt: now,
        updatedAt: now,
        priority: Priority.low,
      );

      // Assert
      expect(todo1 == todo2, isTrue);
      expect(todo1 == todo3, isFalse);
      expect(todo1.hashCode == todo2.hashCode, isTrue);
      expect(todo1.hashCode == todo3.hashCode, isFalse);
    });
  });
}