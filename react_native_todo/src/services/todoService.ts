import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo, CreateTodoRequest, UpdateTodoRequest, Priority } from '../types/Todo';

const STORAGE_KEY = '@todo_app_todos';

class TodoService {
  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  async getAllTodos(): Promise<Todo[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue !== null) {
        const todos = JSON.parse(jsonValue);
        return todos.map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
          dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined,
        }));
      }
      return [];
    } catch (error) {
      console.error('Error loading todos:', error);
      return [];
    }
  }

  async saveTodos(todos: Todo[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(todos);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving todos:', error);
      throw error;
    }
  }

  async createTodo(request: CreateTodoRequest): Promise<Todo> {
    try {
      const todos = await this.getAllTodos();
      const newTodo: Todo = {
        id: this.generateId(),
        text: request.text,
        completed: false,
        priority: request.priority,
        dueDate: request.dueDate,
        createdAt: new Date(),
      };

      const updatedTodos = [...todos, newTodo];
      await this.saveTodos(updatedTodos);
      return newTodo;
    } catch (error) {
      console.error('Error creating todo:', error);
      throw error;
    }
  }

  async updateTodo(id: string, updates: UpdateTodoRequest): Promise<Todo | null> {
    try {
      const todos = await this.getAllTodos();
      const todoIndex = todos.findIndex(todo => todo.id === id);
      
      if (todoIndex === -1) {
        return null;
      }

      const updatedTodo = {
        ...todos[todoIndex],
        ...updates,
      };

      todos[todoIndex] = updatedTodo;
      await this.saveTodos(todos);
      return updatedTodo;
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  }

  async deleteTodo(id: string): Promise<boolean> {
    try {
      const todos = await this.getAllTodos();
      const filteredTodos = todos.filter(todo => todo.id !== id);
      
      if (filteredTodos.length === todos.length) {
        return false; // Todo not found
      }

      await this.saveTodos(filteredTodos);
      return true;
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  }

  async toggleTodoCompleted(id: string): Promise<Todo | null> {
    try {
      const todos = await this.getAllTodos();
      const todo = todos.find(t => t.id === id);
      
      if (!todo) {
        return null;
      }

      return await this.updateTodo(id, { completed: !todo.completed });
    } catch (error) {
      console.error('Error toggling todo completion:', error);
      throw error;
    }
  }

  async clearCompleted(): Promise<void> {
    try {
      const todos = await this.getAllTodos();
      const incompleteTodos = todos.filter(todo => !todo.completed);
      await this.saveTodos(incompleteTodos);
    } catch (error) {
      console.error('Error clearing completed todos:', error);
      throw error;
    }
  }

  async searchTodos(searchTerm: string): Promise<Todo[]> {
    try {
      const todos = await this.getAllTodos();
      const lowercaseSearch = searchTerm.toLowerCase();
      
      return todos.filter(todo =>
        todo.text.toLowerCase().includes(lowercaseSearch)
      );
    } catch (error) {
      console.error('Error searching todos:', error);
      return [];
    }
  }

  async getTodosByPriority(priority: Priority): Promise<Todo[]> {
    try {
      const todos = await this.getAllTodos();
      return todos.filter(todo => todo.priority === priority);
    } catch (error) {
      console.error('Error filtering todos by priority:', error);
      return [];
    }
  }

  async getStats() {
    try {
      const todos = await this.getAllTodos();
      const completed = todos.filter(todo => todo.completed).length;
      const total = todos.length;
      const pending = total - completed;
      
      const priorityStats = {
        [Priority.HIGH]: todos.filter(todo => todo.priority === Priority.HIGH && !todo.completed).length,
        [Priority.MEDIUM]: todos.filter(todo => todo.priority === Priority.MEDIUM && !todo.completed).length,
        [Priority.LOW]: todos.filter(todo => todo.priority === Priority.LOW && !todo.completed).length,
      };

      return {
        total,
        completed,
        pending,
        priorityStats,
      };
    } catch (error) {
      console.error('Error getting stats:', error);
      return {
        total: 0,
        completed: 0,
        pending: 0,
        priorityStats: {
          [Priority.HIGH]: 0,
          [Priority.MEDIUM]: 0,
          [Priority.LOW]: 0,
        },
      };
    }
  }
}

export default new TodoService();