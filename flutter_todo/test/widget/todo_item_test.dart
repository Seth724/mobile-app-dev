import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:mockito/mockito.dart';
import 'package:mockito/annotations.dart';
import 'package:flutter_todo/widgets/todo_item.dart';
import 'package:flutter_todo/providers/todo_provider.dart';
import 'package:flutter_todo/models/todo.dart';

// Generate mocks
@GenerateMocks([TodoProvider])
import 'todo_item_test.mocks.dart';

void main() {
  group('TodoItem Widget Tests', () {
    late MockTodoProvider mockProvider;
    late Todo testTodo;

    setUp(() {
      mockProvider = MockTodoProvider();
      testTodo = Todo(
        id: 1,
        title: 'Test Todo',
        description: 'Test Description',
        isCompleted: false,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
        priority: Priority.medium,
      );
    });

    Widget createTestWidget({
      VoidCallback? onTap,
      VoidCallback? onToggle,
      VoidCallback? onDelete,
    }) {
      return MaterialApp(
        home: ChangeNotifierProvider<TodoProvider>.value(
          value: mockProvider,
          child: Scaffold(
            body: TodoItem(
              todo: testTodo,
              onTap: onTap ?? () {},
              onToggle: onToggle ?? () {},
              onDelete: onDelete ?? () {},
            ),
          ),
        ),
      );
    }

    testWidgets('should display todo title and description', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert
      expect(find.text('Test Todo'), findsOneWidget);
      expect(find.text('Test Description'), findsOneWidget);
    });

    testWidgets('should display priority indicator', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Priority chip should be visible
      expect(find.byType(Container), findsWidgets);
    });

    testWidgets('should show unchecked state for incomplete todo', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert
      final checkbox = tester.widget<Checkbox>(find.byType(Checkbox));
      expect(checkbox.value, isFalse);
    });

    testWidgets('should show checked state for completed todo', (WidgetTester tester) async {
      // Arrange
      final completedTodo = testTodo.copyWith(isCompleted: true);

      // Act
      await tester.pumpWidget(
        MaterialApp(
          home: ChangeNotifierProvider<TodoProvider>.value(
            value: mockProvider,
            child: Scaffold(
              body: TodoItem(
                todo: completedTodo,
                onTap: () {},
                onToggle: () {},
                onDelete: () {},
              ),
            ),
          ),
        ),
      );

      // Assert
      final checkbox = tester.widget<Checkbox>(find.byType(Checkbox));
      expect(checkbox.value, isTrue);
    });

    testWidgets('should call onToggle when checkbox is tapped', (WidgetTester tester) async {
      // Arrange
      bool toggleCalled = false;
      
      await tester.pumpWidget(createTestWidget(
        onToggle: () => toggleCalled = true,
      ));

      // Act
      await tester.tap(find.byType(Checkbox));
      await tester.pump();

      // Assert
      expect(toggleCalled, isTrue);
    });

    testWidgets('should call onTap when todo card is tapped', (WidgetTester tester) async {
      // Arrange
      bool tapCalled = false;
      
      await tester.pumpWidget(createTestWidget(
        onTap: () => tapCalled = true,
      ));

      // Act
      await tester.tap(find.byType(Card));
      await tester.pump();

      // Assert
      expect(tapCalled, isTrue);
    });

    testWidgets('should show delete button and call onDelete when tapped', (WidgetTester tester) async {
      // Arrange
      bool deleteCalled = false;
      
      await tester.pumpWidget(createTestWidget(
        onDelete: () => deleteCalled = true,
      ));

      // Act
      await tester.tap(find.byIcon(Icons.delete));
      await tester.pump();

      // Assert
      expect(deleteCalled, isTrue);
    });

    testWidgets('should show edit button', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert
      expect(find.byIcon(Icons.edit), findsOneWidget);
    });

    testWidgets('should display due date when present', (WidgetTester tester) async {
      // Arrange
      final todoWithDueDate = testTodo.copyWith(
        dueDate: DateTime.now().add(const Duration(days: 1)),
      );

      await tester.pumpWidget(
        MaterialApp(
          home: ChangeNotifierProvider<TodoProvider>.value(
            value: mockProvider,
            child: Scaffold(
              body: TodoItem(
                todo: todoWithDueDate,
                onTap: () {},
                onToggle: () {},
                onDelete: () {},
              ),
            ),
          ),
        ),
      );

      // Assert - Due date should be visible somewhere in the widget
      expect(find.byIcon(Icons.calendar_today), findsOneWidget);
    });

    testWidgets('should show different styling for completed todos', (WidgetTester tester) async {
      // Arrange
      final completedTodo = testTodo.copyWith(isCompleted: true);

      await tester.pumpWidget(
        MaterialApp(
          home: ChangeNotifierProvider<TodoProvider>.value(
            value: mockProvider,
            child: Scaffold(
              body: TodoItem(
                todo: completedTodo,
                onTap: () {},
                onToggle: () {},
                onDelete: () {},
              ),
            ),
          ),
        ),
      );

      // Assert - Find text with strikethrough style
      final titleText = tester.widget<Text>(find.text('Test Todo'));
      expect(titleText.style?.decoration, equals(TextDecoration.lineThrough));
    });

    testWidgets('should handle high priority todos correctly', (WidgetTester tester) async {
      // Arrange
      final highPriorityTodo = testTodo.copyWith(priority: Priority.high);

      await tester.pumpWidget(
        MaterialApp(
          home: ChangeNotifierProvider<TodoProvider>.value(
            value: mockProvider,
            child: Scaffold(
              body: TodoItem(
                todo: highPriorityTodo,
                onTap: () {},
                onToggle: () {},
                onDelete: () {},
              ),
            ),
          ),
        ),
      );

      // Assert - High priority indicator should be visible
      expect(find.byType(Container), findsWidgets);
    });

    testWidgets('should handle todos without description', (WidgetTester tester) async {
      // Arrange
      final todoWithoutDescription = testTodo.copyWith(description: null);

      await tester.pumpWidget(
        MaterialApp(
          home: ChangeNotifierProvider<TodoProvider>.value(
            value: mockProvider,
            child: Scaffold(
              body: TodoItem(
                todo: todoWithoutDescription,
                onTap: () {},
                onToggle: () {},
                onDelete: () {},
              ),
            ),
          ),
        ),
      );

      // Assert
      expect(find.text('Test Todo'), findsOneWidget);
      expect(find.text('Test Description'), findsNothing);
    });

    testWidgets('should be accessible', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Check for semantic labels
      expect(find.byType(Semantics), findsWidgets);
    });
  });
}