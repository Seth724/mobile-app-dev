import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Todo, CreateTodoRequest, UpdateTodoRequest, Priority, TodoFilter } from '../types/Todo';
import todoService from '../services/todoService';

interface TodoState {
  todos: Todo[];
  filter: TodoFilter;
  isLoading: boolean;
  error: string | null;
}

type TodoAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_TODOS'; payload: Todo[] }
  | { type: 'ADD_TODO'; payload: Todo }
  | { type: 'UPDATE_TODO'; payload: Todo }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'SET_FILTER'; payload: TodoFilter }
  | { type: 'CLEAR_COMPLETED' };

const initialState: TodoState = {
  todos: [],
  filter: {},
  isLoading: false,
  error: null,
};

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_TODOS':
      return { ...state, todos: action.payload };
    
    case 'ADD_TODO':
      return { ...state, todos: [...state.todos, action.payload] };
    
    case 'UPDATE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id ? action.payload : todo
        ),
      };
    
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload),
      };
    
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed),
      };
    
    default:
      return state;
  }
}

interface TodoContextType {
  state: TodoState;
  loadTodos: () => Promise<void>;
  createTodo: (request: CreateTodoRequest) => Promise<void>;
  updateTodo: (id: string, updates: UpdateTodoRequest) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  clearCompleted: () => Promise<void>;
  setFilter: (filter: TodoFilter) => void;
  getFilteredTodos: () => Todo[];
  getStats: () => Promise<any>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};

interface TodoProviderProps {
  children: ReactNode;
}

export const TodoProvider: React.FC<TodoProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  const loadTodos = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const todos = await todoService.getAllTodos();
      dispatch({ type: 'SET_TODOS', payload: todos });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load todos' });
      console.error('Error loading todos:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const createTodo = async (request: CreateTodoRequest) => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const newTodo = await todoService.createTodo(request);
      dispatch({ type: 'ADD_TODO', payload: newTodo });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to create todo' });
      console.error('Error creating todo:', error);
    }
  };

  const updateTodo = async (id: string, updates: UpdateTodoRequest) => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const updatedTodo = await todoService.updateTodo(id, updates);
      if (updatedTodo) {
        dispatch({ type: 'UPDATE_TODO', payload: updatedTodo });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update todo' });
      console.error('Error updating todo:', error);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const success = await todoService.deleteTodo(id);
      if (success) {
        dispatch({ type: 'DELETE_TODO', payload: id });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete todo' });
      console.error('Error deleting todo:', error);
    }
  };

  const toggleTodo = async (id: string) => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const updatedTodo = await todoService.toggleTodoCompleted(id);
      if (updatedTodo) {
        dispatch({ type: 'UPDATE_TODO', payload: updatedTodo });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to toggle todo' });
      console.error('Error toggling todo:', error);
    }
  };

  const clearCompleted = async () => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null });
      
      await todoService.clearCompleted();
      dispatch({ type: 'CLEAR_COMPLETED' });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to clear completed todos' });
      console.error('Error clearing completed todos:', error);
    }
  };

  const setFilter = (filter: TodoFilter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  };

  const getFilteredTodos = (): Todo[] => {
    let filtered = state.todos;

    if (state.filter.completed !== undefined) {
      filtered = filtered.filter(todo => todo.completed === state.filter.completed);
    }

    if (state.filter.priority) {
      filtered = filtered.filter(todo => todo.priority === state.filter.priority);
    }

    if (state.filter.search) {
      const searchLower = state.filter.search.toLowerCase();
      filtered = filtered.filter(todo =>
        todo.text.toLowerCase().includes(searchLower)
      );
    }

    return filtered.sort((a, b) => {
      // Sort by completion status first (incomplete first)
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      
      // Then by priority (high to low)
      const priorityOrder = { [Priority.HIGH]: 3, [Priority.MEDIUM]: 2, [Priority.LOW]: 1 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      
      // Finally by creation date (newest first)
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  };

  const getStats = async () => {
    return await todoService.getStats();
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const value: TodoContextType = {
    state,
    loadTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    setFilter,
    getFilteredTodos,
    getStats,
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};