import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:provider/provider.dart';
import 'package:flutter_todo/main.dart' as app;
import 'package:flutter_todo/providers/todo_provider.dart';
import 'package:flutter_todo/models/todo.dart';
import 'package:flutter_todo/widgets/filter_chip_bar.dart';

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  group('Todo App Integration Tests', () {
    testWidgets('complete todo app workflow', (WidgetTester tester) async {
      // Launch the app
      app.main();
      await tester.pumpAndSettle();

      // Verify app starts with empty state
      expect(find.text('No tasks yet!'), findsOneWidget);
      expect(find.text('Add Your First Task'), findsOneWidget);

      // Test adding a new todo
      await tester.tap(find.text('Add Your First Task'));
      await tester.pumpAndSettle();

      // Fill in the add todo form
      await tester.enterText(find.byType(TextField).first, 'Buy groceries');
      
      // Select priority (tap medium priority)
      await tester.tap(find.text('Medium'));
      await tester.pumpAndSettle();

      // Save the todo
      await tester.tap(find.text('Add Todo'));
      await tester.pumpAndSettle();

      // Verify todo was added
      expect(find.text('Buy groceries'), findsOneWidget);
      expect(find.text('No tasks yet!'), findsNothing);

      // Test adding another todo with due date
      await tester.tap(find.byIcon(Icons.add));
      await tester.pumpAndSettle();

      await tester.enterText(find.byType(TextField).first, 'Complete project');
      
      // Select high priority
      await tester.tap(find.text('High'));
      await tester.pumpAndSettle();

      // Set due date
      await tester.tap(find.byIcon(Icons.calendar_today));
      await tester.pumpAndSettle();
      
      // Tap OK on date picker (assuming it opens)
      await tester.tap(find.text('OK'));
      await tester.pumpAndSettle();

      // Save the todo
      await tester.tap(find.text('Add Todo'));
      await tester.pumpAndSettle();

      // Verify both todos are shown
      expect(find.text('Buy groceries'), findsOneWidget);
      expect(find.text('Complete project'), findsOneWidget);

      // Test completing a todo
      await tester.tap(find.byType(Checkbox).first);
      await tester.pumpAndSettle();

      // Verify the checkbox state changed
      final completedCheckbox = tester.widget<Checkbox>(find.byType(Checkbox).first);
      expect(completedCheckbox.value, isTrue);

      // Test filtering - tap "Active" filter
      await tester.tap(find.text('Active'));
      await tester.pumpAndSettle();

      // Should only show incomplete todos
      expect(find.text('Complete project'), findsOneWidget);
      expect(find.text('Buy groceries'), findsNothing);

      // Test filtering - tap "Completed" filter
      await tester.tap(find.text('Completed'));
      await tester.pumpAndSettle();

      // Should only show completed todos
      expect(find.text('Buy groceries'), findsOneWidget);
      expect(find.text('Complete project'), findsNothing);

      // Clear filters
      await tester.tap(find.text('Clear'));
      await tester.pumpAndSettle();

      // Should show all todos again
      expect(find.text('Buy groceries'), findsOneWidget);
      expect(find.text('Complete project'), findsOneWidget);

      // Test search functionality
      await tester.enterText(find.byType(TextField).last, 'project');
      await tester.pumpAndSettle();

      // Should only show matching todo
      expect(find.text('Complete project'), findsOneWidget);
      expect(find.text('Buy groceries'), findsNothing);

      // Clear search
      await tester.enterText(find.byType(TextField).last, '');
      await tester.pumpAndSettle();

      // Test editing a todo
      await tester.tap(find.byIcon(Icons.edit).first);
      await tester.pumpAndSettle();

      // Clear current text and enter new text
      await tester.enterText(find.byType(TextField).first, 'Buy organic groceries');
      
      // Save changes
      await tester.tap(find.text('Update Todo'));
      await tester.pumpAndSettle();

      // Verify todo was updated
      expect(find.text('Buy organic groceries'), findsOneWidget);
      expect(find.text('Buy groceries'), findsNothing);

      // Test deleting a todo
      await tester.tap(find.byIcon(Icons.delete).first);
      await tester.pumpAndSettle();

      // Confirm deletion
      await tester.tap(find.text('Delete'));
      await tester.pumpAndSettle();

      // Verify todo was deleted
      expect(find.text('Buy organic groceries'), findsNothing);
      expect(find.text('Complete project'), findsOneWidget);

      // Test statistics screen
      await tester.tap(find.text('Stats'));
      await tester.pumpAndSettle();

      // Verify stats are displayed
      expect(find.text('Todo Statistics'), findsOneWidget);
      expect(find.text('Total Tasks'), findsOneWidget);
      expect(find.text('Completed'), findsOneWidget);
      expect(find.text('Active'), findsOneWidget);

      // Go back to home
      await tester.tap(find.text('Home'));
      await tester.pumpAndSettle();

      // Test clearing completed todos
      await tester.tap(find.byIcon(Icons.more_vert));
      await tester.pumpAndSettle();

      await tester.tap(find.text('Clear Completed'));
      await tester.pumpAndSettle();

      // Should only show active todos
      expect(find.text('Complete project'), findsOneWidget);
    });

    testWidgets('priority filtering workflow', (WidgetTester tester) async {
      // Launch the app
      app.main();
      await tester.pumpAndSettle();

      // Add todos with different priorities
      final priorities = [Priority.high, Priority.medium, Priority.low];
      final titles = ['High Priority Task', 'Medium Priority Task', 'Low Priority Task'];

      for (int i = 0; i < priorities.length; i++) {
        await tester.tap(find.byIcon(Icons.add));
        await tester.pumpAndSettle();

        await tester.enterText(find.byType(TextField).first, titles[i]);
        await tester.tap(find.text(priorities[i].displayName));
        await tester.pumpAndSettle();

        await tester.tap(find.text('Add Todo'));
        await tester.pumpAndSettle();
      }

      // Test filtering by high priority
      await tester.tap(find.text('High'));
      await tester.pumpAndSettle();

      expect(find.text('High Priority Task'), findsOneWidget);
      expect(find.text('Medium Priority Task'), findsNothing);
      expect(find.text('Low Priority Task'), findsNothing);

      // Test filtering by medium priority
      await tester.tap(find.text('Medium'));
      await tester.pumpAndSettle();

      expect(find.text('High Priority Task'), findsNothing);
      expect(find.text('Medium Priority Task'), findsOneWidget);
      expect(find.text('Low Priority Task'), findsNothing);

      // Clear filters and verify all are shown
      await tester.tap(find.text('Clear'));
      await tester.pumpAndSettle();

      expect(find.text('High Priority Task'), findsOneWidget);
      expect(find.text('Medium Priority Task'), findsOneWidget);
      expect(find.text('Low Priority Task'), findsOneWidget);
    });

    testWidgets('responsive design test', (WidgetTester tester) async {
      // Test on different screen sizes
      final sizes = [
        const Size(400, 800), // Small phone
        const Size(800, 1200), // Tablet
        const Size(1200, 800), // Landscape
      ];

      for (final size in sizes) {
        tester.view.physicalSize = size;
        tester.view.devicePixelRatio = 1.0;

        // Launch the app
        app.main();
        await tester.pumpAndSettle();

        // Verify the app renders correctly
        expect(find.byType(Scaffold), findsOneWidget);
        expect(find.text('My Tasks'), findsOneWidget);

        // Test filter chip bar scrolling
        expect(find.byType(FilterChipBar), findsOneWidget);
        
        // The filter chips should be scrollable on narrow screens
        if (size.width < 600) {
          await tester.drag(find.byType(SingleChildScrollView).first, const Offset(-100, 0));
          await tester.pumpAndSettle();
        }

        // App should still be functional
        expect(find.byIcon(Icons.add), findsOneWidget);
      }

      // Reset size
      tester.view.resetPhysicalSize();
    });

    testWidgets('data persistence test', (WidgetTester tester) async {
      // Launch the app
      app.main();
      await tester.pumpAndSettle();

      // Add a todo
      await tester.tap(find.byIcon(Icons.add));
      await tester.pumpAndSettle();

      await tester.enterText(find.byType(TextField).first, 'Persistent Todo');
      await tester.tap(find.text('Add Todo'));
      await tester.pumpAndSettle();

      // Verify todo was added
      expect(find.text('Persistent Todo'), findsOneWidget);

      // Simulate app restart by hot restart
      await tester.binding.reassembleApplication();
      await tester.pumpAndSettle();

      // Verify todo persists after restart
      expect(find.text('Persistent Todo'), findsOneWidget);
    });
  });
}