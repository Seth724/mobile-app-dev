import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { TodoProvider, useTodos } from '../../src/context/TodoContext';
import { Priority } from '../../src/types/Todo';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage');
const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

// Test component to use the context
const TestComponent: React.FC = () => {
  const {
    todos,
    filteredTodos,
    loading,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    clearFilters,
    clearCompleted,
  } = useTodos();

  return (
    <>
      <text testID="loading">{loading ? 'Loading' : 'Loaded'}</text>
      <text testID="todo-count">{todos.length}</text>
      <text testID="filtered-count">{filteredTodos.length}</text>
      <button
        testID="add-todo"
        onPress={() =>
          addTodo({
            text: 'New Todo',
            priority: Priority.MEDIUM,
          })
        }
      />
      <button
        testID="toggle-first"
        onPress={() => todos.length > 0 && toggleTodo(todos[0].id)}
      />
      <button
        testID="delete-first"
        onPress={() => todos.length > 0 && deleteTodo(todos[0].id)}
      />
      <button
        testID="search"
        onPress={() => setSearchQuery('test')}
      />
      <button
        testID="filter-active"
        onPress={() => setStatusFilter('active')}
      />
      <button
        testID="filter-priority"
        onPress={() => setPriorityFilter(Priority.HIGH)}
      />
      <button testID="clear-filters" onPress={clearFilters} />
      <button testID="clear-completed" onPress={clearCompleted} />
    </>
  );
};

const renderWithProvider = () => {
  return render(
    <TodoProvider>
      <TestComponent />
    </TodoProvider>
  );
};

describe('TodoContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAsyncStorage.getItem.mockResolvedValue('[]');
  });

  describe('Provider initialization', () => {
    it('should initialize with empty todos and loading state', async () => {
      const { getByTestId } = renderWithProvider();

      expect(getByTestId('loading').children[0]).toBe('Loading');
      expect(getByTestId('todo-count').children[0]).toBe('0');

      await waitFor(() => {
        expect(getByTestId('loading').children[0]).toBe('Loaded');
      });
    });

    it('should load existing todos on initialization', async () => {
      const existingTodos = [
        {
          id: '1',
          text: 'Existing Todo',
          completed: false,
          priority: Priority.MEDIUM,
          createdAt: new Date().toISOString(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));

      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('1');
      });
    });
  });

  describe('Todo operations', () => {
    it('should add a new todo', async () => {
      mockAsyncStorage.setItem.mockResolvedValue();

      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('loading').children[0]).toBe('Loaded');
      });

      fireEvent.press(getByTestId('add-todo'));

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('1');
      });

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@todo_app_todos',
        expect.stringContaining('New Todo')
      );
    });

    it('should toggle todo completion', async () => {
      const existingTodos = [
        {
          id: '1',
          text: 'Test Todo',
          completed: false,
          priority: Priority.MEDIUM,
          createdAt: new Date().toISOString(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));
      mockAsyncStorage.setItem.mockResolvedValue();

      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('loading').children[0]).toBe('Loaded');
      });

      fireEvent.press(getByTestId('toggle-first'));

      await waitFor(() => {
        expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
          '@todo_app_todos',
          expect.stringContaining('"completed":true')
        );
      });
    });

    it('should delete a todo', async () => {
      const existingTodos = [
        {
          id: '1',
          text: 'Test Todo',
          completed: false,
          priority: Priority.MEDIUM,
          createdAt: new Date().toISOString(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));
      mockAsyncStorage.setItem.mockResolvedValue();

      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('1');
      });

      fireEvent.press(getByTestId('delete-first'));

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('0');
      });
    });
  });

  describe('Filtering', () => {
    beforeEach(async () => {
      const existingTodos = [
        {
          id: '1',
          text: 'Test Active Todo',
          completed: false,
          priority: Priority.HIGH,
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          text: 'Test Completed Todo',
          completed: true,
          priority: Priority.MEDIUM,
          createdAt: new Date().toISOString(),
        },
        {
          id: '3',
          text: 'Another Active Todo',
          completed: false,
          priority: Priority.LOW,
          createdAt: new Date().toISOString(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));
    });

    it('should filter todos by search query', async () => {
      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('3');
        expect(getByTestId('filtered-count').children[0]).toBe('3');
      });

      fireEvent.press(getByTestId('search'));

      await waitFor(() => {
        expect(getByTestId('filtered-count').children[0]).toBe('2'); // Two todos contain 'test'
      });
    });

    it('should filter todos by status', async () => {
      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('3');
      });

      fireEvent.press(getByTestId('filter-active'));

      await waitFor(() => {
        expect(getByTestId('filtered-count').children[0]).toBe('2'); // Two active todos
      });
    });

    it('should filter todos by priority', async () => {
      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('3');
      });

      fireEvent.press(getByTestId('filter-priority'));

      await waitFor(() => {
        expect(getByTestId('filtered-count').children[0]).toBe('1'); // One high priority todo
      });
    });

    it('should clear all filters', async () => {
      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('3');
      });

      // Apply filters
      fireEvent.press(getByTestId('search'));
      fireEvent.press(getByTestId('filter-active'));

      await waitFor(() => {
        expect(getByTestId('filtered-count').children[0]).toBe('2');
      });

      // Clear filters
      fireEvent.press(getByTestId('clear-filters'));

      await waitFor(() => {
        expect(getByTestId('filtered-count').children[0]).toBe('3');
      });
    });
  });

  describe('Clear completed todos', () => {
    it('should remove all completed todos', async () => {
      const existingTodos = [
        {
          id: '1',
          text: 'Active Todo',
          completed: false,
          priority: Priority.MEDIUM,
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          text: 'Completed Todo',
          completed: true,
          priority: Priority.MEDIUM,
          createdAt: new Date().toISOString(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));
      mockAsyncStorage.setItem.mockResolvedValue();

      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('2');
      });

      fireEvent.press(getByTestId('clear-completed'));

      await waitFor(() => {
        expect(getByTestId('todo-count').children[0]).toBe('1');
      });

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@todo_app_todos',
        expect.not.stringContaining('Completed Todo')
      );
    });
  });

  describe('Error handling', () => {
    it('should handle AsyncStorage errors gracefully', async () => {
      mockAsyncStorage.getItem.mockRejectedValue(new Error('Storage error'));
      console.error = jest.fn();

      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('loading').children[0]).toBe('Loaded');
        expect(getByTestId('todo-count').children[0]).toBe('0');
      });

      expect(console.error).toHaveBeenCalled();
    });

    it('should handle save errors gracefully', async () => {
      mockAsyncStorage.getItem.mockResolvedValue('[]');
      mockAsyncStorage.setItem.mockRejectedValue(new Error('Save error'));
      console.error = jest.fn();

      const { getByTestId } = renderWithProvider();

      await waitFor(() => {
        expect(getByTestId('loading').children[0]).toBe('Loaded');
      });

      fireEvent.press(getByTestId('add-todo'));

      await waitFor(() => {
        expect(console.error).toHaveBeenCalled();
      });
    });
  });
});