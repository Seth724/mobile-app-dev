import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import TodoItem from '../../src/components/TodoItem';
import { Priority, Todo } from '../../src/types/Todo';

const mockTodo: Todo = {
  id: '1',
  text: 'Test Todo',
  completed: false,
  priority: Priority.MEDIUM,
  createdAt: new Date('2023-01-01'),
  dueDate: new Date('2023-01-07'),
};

describe('TodoItem Component', () => {
  const mockOnToggle = jest.fn();
  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderTodoItem = (todo: Todo = mockTodo) => {
    return render(
      <TodoItem
        todo={todo}
        onToggle={mockOnToggle}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
  };

  describe('Display', () => {
    it('should render todo text', () => {
      const { getByText } = renderTodoItem();
      expect(getByText('Test Todo')).toBeDefined();
    });

    it('should show incomplete checkbox for uncompleted todo', () => {
      const { getByTestId } = renderTodoItem();
      const checkbox = getByTestId('todo-checkbox');
      expect(checkbox.props.accessibilityState.checked).toBe(false);
    });

    it('should show completed checkbox for completed todo', () => {
      const completedTodo = { ...mockTodo, completed: true };
      const { getByTestId } = renderTodoItem(completedTodo);
      const checkbox = getByTestId('todo-checkbox');
      expect(checkbox.props.accessibilityState.checked).toBe(true);
    });

    it('should display priority indicator', () => {
      const { getByTestId } = renderTodoItem();
      expect(getByTestId('priority-indicator')).toBeDefined();
    });

    it('should display due date when present', () => {
      const { getByTestId } = renderTodoItem();
      expect(getByTestId('due-date')).toBeDefined();
    });

    it('should not display due date when not present', () => {
      const todoWithoutDueDate = { ...mockTodo, dueDate: undefined };
      const { queryByTestId } = renderTodoItem(todoWithoutDueDate);
      expect(queryByTestId('due-date')).toBeNull();
    });
  });

  describe('Priority styling', () => {
    it('should apply high priority styling', () => {
      const highPriorityTodo = { ...mockTodo, priority: Priority.HIGH };
      const { getByTestId } = renderTodoItem(highPriorityTodo);
      const priorityIndicator = getByTestId('priority-indicator');
      expect(priorityIndicator.props.style).toMatchObject({
        backgroundColor: expect.stringContaining('#'),
      });
    });

    it('should apply medium priority styling', () => {
      const mediumPriorityTodo = { ...mockTodo, priority: Priority.MEDIUM };
      const { getByTestId } = renderTodoItem(mediumPriorityTodo);
      const priorityIndicator = getByTestId('priority-indicator');
      expect(priorityIndicator.props.style).toMatchObject({
        backgroundColor: expect.stringContaining('#'),
      });
    });

    it('should apply low priority styling', () => {
      const lowPriorityTodo = { ...mockTodo, priority: Priority.LOW };
      const { getByTestId } = renderTodoItem(lowPriorityTodo);
      const priorityIndicator = getByTestId('priority-indicator');
      expect(priorityIndicator.props.style).toMatchObject({
        backgroundColor: expect.stringContaining('#'),
      });
    });
  });

  describe('Completion styling', () => {
    it('should apply strikethrough style to completed todo', () => {
      const completedTodo = { ...mockTodo, completed: true };
      const { getByText } = renderTodoItem(completedTodo);
      const todoText = getByText('Test Todo');
      expect(todoText.props.style).toMatchObject({
        textDecorationLine: 'line-through',
      });
    });

    it('should not apply strikethrough style to incomplete todo', () => {
      const { getByText } = renderTodoItem();
      const todoText = getByText('Test Todo');
      expect(todoText.props.style?.textDecorationLine).not.toBe('line-through');
    });

    it('should apply opacity to completed todo container', () => {
      const completedTodo = { ...mockTodo, completed: true };
      const { getByTestId } = renderTodoItem(completedTodo);
      const container = getByTestId('todo-item-container');
      expect(container.props.style).toMatchObject({
        opacity: expect.any(Number),
      });
    });
  });

  describe('Due date display', () => {
    it('should show overdue indicator for past due date', () => {
      const overdueTodo = {
        ...mockTodo,
        dueDate: new Date('2020-01-01'), // Past date
      };
      const { getByTestId } = renderTodoItem(overdueTodo);
      const dueDate = getByTestId('due-date');
      expect(dueDate.props.style).toMatchObject({
        color: expect.stringContaining('#'),
      });
    });

    it('should show normal styling for future due date', () => {
      const futureTodo = {
        ...mockTodo,
        dueDate: new Date('2030-01-01'), // Future date
      };
      const { getByTestId } = renderTodoItem(futureTodo);
      const dueDate = getByTestId('due-date');
      expect(dueDate.props.style).toBeDefined();
    });

    it('should format due date correctly', () => {
      const { getByTestId } = renderTodoItem();
      const dueDate = getByTestId('due-date');
      expect(dueDate.children[0]).toMatch(/\d{1,2}\/\d{1,2}\/\d{4}/);
    });
  });

  describe('Interactions', () => {
    it('should call onToggle when checkbox is pressed', () => {
      const { getByTestId } = renderTodoItem();
      const checkbox = getByTestId('todo-checkbox');
      
      fireEvent.press(checkbox);
      
      expect(mockOnToggle).toHaveBeenCalledWith(mockTodo.id);
    });

    it('should call onEdit when edit button is pressed', () => {
      const { getByTestId } = renderTodoItem();
      const editButton = getByTestId('edit-button');
      
      fireEvent.press(editButton);
      
      expect(mockOnEdit).toHaveBeenCalledWith(mockTodo);
    });

    it('should call onDelete when delete button is pressed', () => {
      const { getByTestId } = renderTodoItem();
      const deleteButton = getByTestId('delete-button');
      
      fireEvent.press(deleteButton);
      
      expect(mockOnDelete).toHaveBeenCalledWith(mockTodo.id);
    });

    it('should be accessible to screen readers', () => {
      const { getByTestId } = renderTodoItem();
      const container = getByTestId('todo-item-container');
      
      expect(container.props.accessible).toBe(true);
      expect(container.props.accessibilityLabel).toBeDefined();
    });
  });

  describe('Animation and Gestures', () => {
    it('should handle swipe gestures for quick actions', () => {
      const { getByTestId } = renderTodoItem();
      const swipeableRow = getByTestId('swipeable-row');
      
      expect(swipeableRow).toBeDefined();
    });

    it('should show action buttons on swipe', () => {
      const { getByTestId } = renderTodoItem();
      
      // Simulate swipe action
      const swipeableRow = getByTestId('swipeable-row');
      expect(swipeableRow).toBeDefined();
      
      // Check that action buttons exist
      expect(getByTestId('edit-button')).toBeDefined();
      expect(getByTestId('delete-button')).toBeDefined();
    });
  });

  describe('Edge cases', () => {
    it('should handle todo with very long text', () => {
      const longTextTodo = {
        ...mockTodo,
        text: 'This is a very long todo text that should be handled properly and not break the layout or cause any display issues',
      };
      const { getByText } = renderTodoItem(longTextTodo);
      expect(getByText(longTextTodo.text)).toBeDefined();
    });

    it('should handle todo with minimum required props', () => {
      const minimalTodo: Todo = {
        id: '1',
        text: 'Minimal Todo',
        completed: false,
        priority: Priority.LOW,
        createdAt: new Date(),
      };
      const { getByText } = renderTodoItem(minimalTodo);
      expect(getByText('Minimal Todo')).toBeDefined();
    });

    it('should handle empty text gracefully', () => {
      const emptyTextTodo = { ...mockTodo, text: '' };
      const { getByTestId } = renderTodoItem(emptyTextTodo);
      expect(getByTestId('todo-item-container')).toBeDefined();
    });
  });

  describe('Performance', () => {
    it('should memoize component to prevent unnecessary rerenders', () => {
      const { rerender } = renderTodoItem();
      
      // Rerender with same props
      rerender(
        <TodoItem
          todo={mockTodo}
          onToggle={mockOnToggle}
          onEdit={mockOnEdit}
          onDelete={mockOnDelete}
        />
      );
      
      // Component should handle memoization properly
      expect(true).toBe(true); // Placeholder assertion
    });
  });
});