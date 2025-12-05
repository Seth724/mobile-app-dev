import AsyncStorage from '@react-native-async-storage/async-storage';
import TodoService from '../../src/services/todoService';
import { Priority, Todo } from '../../src/types/Todo';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage');
const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

describe('TodoService', () => {
  let todoService: TodoService;
  
  beforeEach(() => {
    todoService = new TodoService();
    jest.clearAllMocks();
  });

  describe('getAllTodos', () => {
    it('should return empty array when no todos exist', async () => {
      mockAsyncStorage.getItem.mockResolvedValue(null);

      const todos = await todoService.getAllTodos();

      expect(todos).toEqual([]);
      expect(mockAsyncStorage.getItem).toHaveBeenCalledWith('@todo_app_todos');
    });

    it('should return parsed todos when data exists', async () => {
      const mockTodos: Todo[] = [
        {
          id: '1',
          text: 'Test Todo',
          completed: false,
          priority: Priority.MEDIUM,
          createdAt: new Date('2023-01-01'),
          dueDate: new Date('2023-01-02'),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockTodos));

      const todos = await todoService.getAllTodos();

      expect(todos).toHaveLength(1);
      expect(todos[0].text).toBe('Test Todo');
      expect(todos[0].createdAt).toBeInstanceOf(Date);
      expect(todos[0].dueDate).toBeInstanceOf(Date);
    });

    it('should handle invalid JSON data', async () => {
      mockAsyncStorage.getItem.mockResolvedValue('invalid json');
      console.error = jest.fn();

      const todos = await todoService.getAllTodos();

      expect(todos).toEqual([]);
      expect(console.error).toHaveBeenCalled();
    });

    it('should handle AsyncStorage errors', async () => {
      mockAsyncStorage.getItem.mockRejectedValue(new Error('Storage error'));
      console.error = jest.fn();

      const todos = await todoService.getAllTodos();

      expect(todos).toEqual([]);
      expect(console.error).toHaveBeenCalledWith('Error loading todos:', expect.any(Error));
    });
  });

  describe('saveTodos', () => {
    it('should save todos to AsyncStorage', async () => {
      const todos: Todo[] = [
        {
          id: '1',
          text: 'Test Todo',
          completed: false,
          priority: Priority.HIGH,
          createdAt: new Date(),
        },
      ];

      mockAsyncStorage.setItem.mockResolvedValue();

      await todoService.saveTodos(todos);

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@todo_app_todos',
        JSON.stringify(todos)
      );
    });

    it('should handle save errors', async () => {
      const todos: Todo[] = [];
      const error = new Error('Save error');
      
      mockAsyncStorage.setItem.mockRejectedValue(error);
      console.error = jest.fn();

      await expect(todoService.saveTodos(todos)).rejects.toThrow('Save error');
      expect(console.error).toHaveBeenCalledWith('Error saving todos:', error);
    });
  });

  describe('createTodo', () => {
    it('should create a new todo with generated ID', async () => {
      const request = {
        text: 'New Todo',
        priority: Priority.LOW,
        dueDate: new Date('2023-01-01'),
      };

      mockAsyncStorage.getItem.mockResolvedValue('[]');
      mockAsyncStorage.setItem.mockResolvedValue();

      const newTodo = await todoService.createTodo(request);

      expect(newTodo).toMatchObject({
        text: 'New Todo',
        completed: false,
        priority: Priority.LOW,
        dueDate: request.dueDate,
      });
      expect(newTodo.id).toBeDefined();
      expect(newTodo.createdAt).toBeInstanceOf(Date);
    });

    it('should add todo to existing list', async () => {
      const existingTodos: Todo[] = [
        {
          id: '1',
          text: 'Existing Todo',
          completed: false,
          priority: Priority.MEDIUM,
          createdAt: new Date(),
        },
      ];

      const request = {
        text: 'New Todo',
        priority: Priority.HIGH,
      };

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));
      mockAsyncStorage.setItem.mockResolvedValue();

      await todoService.createTodo(request);

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@todo_app_todos',
        expect.stringContaining('New Todo')
      );
    });

    it('should handle creation errors', async () => {
      mockAsyncStorage.getItem.mockRejectedValue(new Error('Load error'));
      console.error = jest.fn();

      const request = {
        text: 'New Todo',
        priority: Priority.MEDIUM,
      };

      await expect(todoService.createTodo(request)).rejects.toThrow();
    });
  });

  describe('updateTodo', () => {
    it('should update existing todo', async () => {
      const existingTodos: Todo[] = [
        {
          id: '1',
          text: 'Original Todo',
          completed: false,
          priority: Priority.MEDIUM,
          createdAt: new Date(),
        },
      ];

      const updates = {
        text: 'Updated Todo',
        completed: true,
      };

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));
      mockAsyncStorage.setItem.mockResolvedValue();

      const updatedTodo = await todoService.updateTodo('1', updates);

      expect(updatedTodo).toMatchObject({
        id: '1',
        text: 'Updated Todo',
        completed: true,
        priority: Priority.MEDIUM,
      });
    });

    it('should return null for non-existent todo', async () => {
      mockAsyncStorage.getItem.mockResolvedValue('[]');

      const updatedTodo = await todoService.updateTodo('nonexistent', { text: 'Updated' });

      expect(updatedTodo).toBeNull();
    });

    it('should handle update errors', async () => {
      mockAsyncStorage.getItem.mockRejectedValue(new Error('Load error'));
      console.error = jest.fn();

      await expect(
        todoService.updateTodo('1', { text: 'Updated' })
      ).rejects.toThrow();
    });
  });

  describe('deleteTodo', () => {
    it('should delete existing todo', async () => {
      const existingTodos: Todo[] = [
        {
          id: '1',
          text: 'Todo 1',
          completed: false,
          priority: Priority.MEDIUM,
          createdAt: new Date(),
        },
        {
          id: '2',
          text: 'Todo 2',
          completed: false,
          priority: Priority.HIGH,
          createdAt: new Date(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));
      mockAsyncStorage.setItem.mockResolvedValue();

      const result = await todoService.deleteTodo('1');

      expect(result).toBe(true);
      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@todo_app_todos',
        expect.not.stringContaining('Todo 1')
      );
    });

    it('should return false for non-existent todo', async () => {
      mockAsyncStorage.getItem.mockResolvedValue('[]');

      const result = await todoService.deleteTodo('nonexistent');

      expect(result).toBe(false);
    });

    it('should handle delete errors', async () => {
      mockAsyncStorage.getItem.mockRejectedValue(new Error('Load error'));
      console.error = jest.fn();

      await expect(todoService.deleteTodo('1')).rejects.toThrow();
    });
  });

  describe('toggleTodoCompleted', () => {
    it('should toggle todo completion status', async () => {
      const existingTodos: Todo[] = [
        {
          id: '1',
          text: 'Test Todo',
          completed: false,
          priority: Priority.MEDIUM,
          createdAt: new Date(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));
      mockAsyncStorage.setItem.mockResolvedValue();

      const toggledTodo = await todoService.toggleTodoCompleted('1');

      expect(toggledTodo).toMatchObject({
        id: '1',
        completed: true,
      });
    });

    it('should return null for non-existent todo', async () => {
      mockAsyncStorage.getItem.mockResolvedValue('[]');

      const result = await todoService.toggleTodoCompleted('nonexistent');

      expect(result).toBeNull();
    });
  });

  describe('getTodosByStatus', () => {
    it('should filter todos by completion status', async () => {
      const existingTodos: Todo[] = [
        {
          id: '1',
          text: 'Completed Todo',
          completed: true,
          priority: Priority.MEDIUM,
          createdAt: new Date(),
        },
        {
          id: '2',
          text: 'Active Todo',
          completed: false,
          priority: Priority.HIGH,
          createdAt: new Date(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));

      const completedTodos = await todoService.getTodosByStatus(true);
      const activeTodos = await todoService.getTodosByStatus(false);

      expect(completedTodos).toHaveLength(1);
      expect(completedTodos[0].text).toBe('Completed Todo');
      expect(activeTodos).toHaveLength(1);
      expect(activeTodos[0].text).toBe('Active Todo');
    });
  });

  describe('getTodosByPriority', () => {
    it('should filter todos by priority', async () => {
      const existingTodos: Todo[] = [
        {
          id: '1',
          text: 'High Priority Todo',
          completed: false,
          priority: Priority.HIGH,
          createdAt: new Date(),
        },
        {
          id: '2',
          text: 'Low Priority Todo',
          completed: false,
          priority: Priority.LOW,
          createdAt: new Date(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));

      const highPriorityTodos = await todoService.getTodosByPriority(Priority.HIGH);
      const lowPriorityTodos = await todoService.getTodosByPriority(Priority.LOW);

      expect(highPriorityTodos).toHaveLength(1);
      expect(highPriorityTodos[0].text).toBe('High Priority Todo');
      expect(lowPriorityTodos).toHaveLength(1);
      expect(lowPriorityTodos[0].text).toBe('Low Priority Todo');
    });
  });

  describe('clearCompletedTodos', () => {
    it('should remove all completed todos', async () => {
      const existingTodos: Todo[] = [
        {
          id: '1',
          text: 'Completed Todo',
          completed: true,
          priority: Priority.MEDIUM,
          createdAt: new Date(),
        },
        {
          id: '2',
          text: 'Active Todo',
          completed: false,
          priority: Priority.HIGH,
          createdAt: new Date(),
        },
      ];

      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(existingTodos));
      mockAsyncStorage.setItem.mockResolvedValue();

      await todoService.clearCompletedTodos();

      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        '@todo_app_todos',
        expect.not.stringContaining('Completed Todo')
      );
    });
  });
});