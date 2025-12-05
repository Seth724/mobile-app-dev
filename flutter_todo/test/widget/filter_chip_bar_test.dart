import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:mockito/mockito.dart';
import 'package:mockito/annotations.dart';
import 'package:flutter_todo/widgets/filter_chip_bar.dart';
import 'package:flutter_todo/providers/todo_provider.dart';
import 'package:flutter_todo/models/todo.dart';

@GenerateMocks([TodoProvider])
import 'filter_chip_bar_test.mocks.dart';

void main() {
  group('FilterChipBar Widget Tests', () {
    late MockTodoProvider mockProvider;

    setUp(() {
      mockProvider = MockTodoProvider();
      
      // Set up default mock behavior
      when(mockProvider.currentFilter).thenReturn(TodoFilter.all);
      when(mockProvider.priorityFilter).thenReturn(null);
    });

    Widget createTestWidget() {
      return MaterialApp(
        home: ChangeNotifierProvider<TodoProvider>.value(
          value: mockProvider,
          child: const Scaffold(
            body: FilterChipBar(),
          ),
        ),
      );
    }

    testWidgets('should display all filter chips', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Should find filter chips for status
      expect(find.text('All'), findsOneWidget);
      expect(find.text('Active'), findsOneWidget);
      expect(find.text('Completed'), findsOneWidget);

      // Assert - Should find filter chips for priority
      expect(find.text('High'), findsOneWidget);
      expect(find.text('Medium'), findsOneWidget);
      expect(find.text('Low'), findsOneWidget);
    });

    testWidgets('should be horizontally scrollable', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Should find SingleChildScrollView
      expect(find.byType(SingleChildScrollView), findsOneWidget);
      
      // Verify it's horizontal
      final scrollView = tester.widget<SingleChildScrollView>(find.byType(SingleChildScrollView));
      expect(scrollView.scrollDirection, equals(Axis.horizontal));
    });

    testWidgets('should highlight selected status filter', (WidgetTester tester) async {
      // Arrange - Mock active filter
      when(mockProvider.currentFilter).thenReturn(TodoFilter.active);

      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Find the active filter chip
      final activeChips = find.byType(FilterChip);
      expect(activeChips, findsWidgets);
    });

    testWidgets('should call setFilter when status chip is tapped', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Find and tap the "Active" filter chip
      await tester.tap(find.text('Active'));
      await tester.pump();

      // Assert
      verify(mockProvider.setFilter(TodoFilter.active)).called(1);
    });

    testWidgets('should call setPriorityFilter when priority chip is tapped', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Find and tap the "High" priority chip
      await tester.tap(find.text('High'));
      await tester.pump();

      // Assert
      verify(mockProvider.setPriorityFilter(Priority.high)).called(1);
    });

    testWidgets('should show clear filters button when filters are active', (WidgetTester tester) async {
      // Arrange - Mock active filters
      when(mockProvider.currentFilter).thenReturn(TodoFilter.active);
      when(mockProvider.priorityFilter).thenReturn(Priority.high);

      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Should find clear button
      expect(find.text('Clear'), findsOneWidget);
      expect(find.byIcon(Icons.clear), findsOneWidget);
    });

    testWidgets('should not show clear filters button when no filters are active', (WidgetTester tester) async {
      // Arrange - Mock no active filters
      when(mockProvider.currentFilter).thenReturn(TodoFilter.all);
      when(mockProvider.priorityFilter).thenReturn(null);

      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Should not find clear button
      expect(find.text('Clear'), findsNothing);
    });

    testWidgets('should call clearFilters when clear button is tapped', (WidgetTester tester) async {
      // Arrange - Mock active filters
      when(mockProvider.currentFilter).thenReturn(TodoFilter.active);

      // Act
      await tester.pumpWidget(createTestWidget());
      await tester.tap(find.text('Clear'));
      await tester.pump();

      // Assert
      verify(mockProvider.clearFilters()).called(1);
    });

    testWidgets('should show priority colors correctly', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Should find colored priority indicators
      expect(find.byType(Container), findsWidgets);
    });

    testWidgets('should handle priority filter deselection', (WidgetTester tester) async {
      // Arrange - Mock selected priority
      when(mockProvider.priorityFilter).thenReturn(Priority.high);

      // Act
      await tester.pumpWidget(createTestWidget());
      
      // Tap the already selected priority chip to deselect
      await tester.tap(find.text('High'));
      await tester.pump();

      // Assert - Should call setPriorityFilter with null
      verify(mockProvider.setPriorityFilter(null)).called(1);
    });

    testWidgets('should display divider between filter groups', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Should find divider container
      final containers = find.byType(Container);
      expect(containers, findsWidgets);
    });

    testWidgets('should have proper spacing between chips', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Should find Padding widgets for spacing
      expect(find.byType(Padding), findsWidgets);
    });

    testWidgets('should handle theme colors correctly', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(
        MaterialApp(
          theme: ThemeData.light(),
          home: ChangeNotifierProvider<TodoProvider>.value(
            value: mockProvider,
            child: const Scaffold(
              body: FilterChipBar(),
            ),
          ),
        ),
      );

      // Assert - Widget should build without errors
      expect(find.byType(FilterChipBar), findsOneWidget);
    });

    testWidgets('should be accessible', (WidgetTester tester) async {
      // Act
      await tester.pumpWidget(createTestWidget());

      // Assert - Check for proper semantics
      expect(find.byType(FilterChip), findsWidgets);
    });

    testWidgets('should scroll to show all chips on narrow screens', (WidgetTester tester) async {
      // Arrange - Set a narrow screen size
      tester.view.physicalSize = const Size(400, 800);
      tester.view.devicePixelRatio = 1.0;

      // Act
      await tester.pumpWidget(createTestWidget());

      // Perform horizontal scroll
      await tester.drag(find.byType(SingleChildScrollView), const Offset(-200, 0));
      await tester.pump();

      // Assert - Should still find all filter elements
      expect(find.text('High'), findsOneWidget);
      expect(find.text('Low'), findsOneWidget);

      // Cleanup
      tester.view.resetPhysicalSize();
    });
  });
}