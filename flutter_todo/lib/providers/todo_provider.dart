import 'package:flutter/material.dart';
import '../models/todo.dart';
import '../services/database_service.dart';

/// Provider class for managing todo state
/// Handles all business logic and state management for the todo application
class TodoProvider with ChangeNotifier {
  final DatabaseService _databaseService = DatabaseService();
  
  List<Todo> _todos = [];
  List<Todo> _filteredTodos = [];
  String _searchQuery = '';
  TodoFilter _currentFilter = TodoFilter.all;
  Priority? _priorityFilter;
  bool _isLoading = false;
  String? _errorMessage;

  // Getters
  List<Todo> get todos => _filteredTodos;
  List<Todo> get allTodos => _todos;
  String get searchQuery => _searchQuery;
  TodoFilter get currentFilter => _currentFilter;
  Priority? get priorityFilter => _priorityFilter;
  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;

  /// Statistics getters
  int get totalTodos => _todos.length;
  int get completedTodos => _todos.where((todo) => todo.isCompleted).length;
  int get pendingTodos => _todos.where((todo) => !todo.isCompleted).length;
  int get overdueTodos => _todos.where((todo) => todo.isOverdue).length;
  int get todayTodos => _todos.where((todo) => todo.isDueToday).length;

  /// Initializes the provider by loading todos from database
  Future<void> init() async {
    await loadTodos();
  }

  /// Loads all todos from the database
  Future<void> loadTodos() async {
    try {
      _setLoading(true);
      _clearError();
      
      _todos = await _databaseService.getAllTodos();
      _applyFiltersAndSearch();
      
    } catch (e) {
      _setError('Failed to load todos: $e');
    } finally {
      _setLoading(false);
    }
  }

  /// Adds a new todo
  Future<bool> addTodo({
    required String title,
    String description = '',
    Priority priority = Priority.medium,
    DateTime? dueDate,
    List<String> tags = const [],
    String? categoryId,
  }) async {
    try {
      _clearError();
      
      final todo = Todo(
        id: null,
        title: title,
        description: description,
        priority: priority,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      );
      
      final id = await _databaseService.insertTodo(todo);
      
      if (id > 0) {
        await loadTodos(); // Refresh the list
        return true;
      }
      return false;
      
    } catch (e) {
      _setError('Failed to add todo: $e');
      return false;
    }
  }

  /// Updates an existing todo
  Future<bool> updateTodo(Todo todo) async {
    try {
      _clearError();
      
      final result = await _databaseService.updateTodo(todo);
      
      if (result > 0) {
        await loadTodos(); // Refresh the list
        return true;
      }
      return false;
      
    } catch (e) {
      _setError('Failed to update todo: $e');
      return false;
    }
  }

  /// Toggles the completion status of a todo
  Future<bool> toggleTodoComplete(Todo todo) async {
    final updatedTodo = todo.copyWith(
      isCompleted: !todo.isCompleted,
      updatedAt: DateTime.now(),
    );
    
    return await updateTodo(updatedTodo);
  }

  /// Deletes a todo
  Future<bool> deleteTodo(Todo todo) async {
    if (todo.id == null) return false;
    
    try {
      _clearError();
      
      final result = await _databaseService.deleteTodo(todo.id!);
      
      if (result > 0) {
        await loadTodos(); // Refresh the list
        return true;
      }
      return false;
      
    } catch (e) {
      _setError('Failed to delete todo: $e');
      return false;
    }
  }

  /// Deletes all completed todos
  Future<bool> deleteCompletedTodos() async {
    try {
      _clearError();
      
      final result = await _databaseService.deleteCompletedTodos();
      
      if (result >= 0) {
        await loadTodos(); // Refresh the list
        return true;
      }
      return false;
      
    } catch (e) {
      _setError('Failed to delete completed todos: $e');
      return false;
    }
  }

  /// Sets the search query and applies filtering
  void setSearchQuery(String query) {
    _searchQuery = query;
    _applyFiltersAndSearch();
    notifyListeners();
  }

  /// Sets the current filter
  void setFilter(TodoFilter filter) {
    _currentFilter = filter;
    _applyFiltersAndSearch();
    notifyListeners();
  }

  /// Sets the priority filter
  void setPriorityFilter(Priority? priority) {
    _priorityFilter = priority;
    _applyFiltersAndSearch();
    notifyListeners();
  }

  /// Clears all filters and search
  void clearFilters() {
    _searchQuery = '';
    _currentFilter = TodoFilter.all;
    _priorityFilter = null;
    _applyFiltersAndSearch();
    notifyListeners();
  }

  /// Applies current filters and search query
  void _applyFiltersAndSearch() {
    List<Todo> filtered = List.from(_todos);
    
    // Apply status filter
    switch (_currentFilter) {
      case TodoFilter.active:
        filtered = filtered.where((todo) => !todo.isCompleted).toList();
        break;
      case TodoFilter.completed:
        filtered = filtered.where((todo) => todo.isCompleted).toList();
        break;
      case TodoFilter.overdue:
        filtered = filtered.where((todo) => todo.isOverdue).toList();
        break;
      case TodoFilter.today:
        filtered = filtered.where((todo) => todo.isDueToday).toList();
        break;
      case TodoFilter.all:
        // No filtering needed
        break;
    }
    
    // Apply priority filter
    if (_priorityFilter != null) {
      filtered = filtered.where((todo) => todo.priority == _priorityFilter).toList();
    }
    
    // Apply search filter
    if (_searchQuery.isNotEmpty) {
      filtered = filtered.where((todo) {
        return todo.title.toLowerCase().contains(_searchQuery.toLowerCase()) ||
               todo.description.toLowerCase().contains(_searchQuery.toLowerCase());
      }).toList();
    }
    
    _filteredTodos = filtered;
  }

  /// Sets loading state
  void _setLoading(bool loading) {
    _isLoading = loading;
    notifyListeners();
  }

  /// Sets error message
  void _setError(String message) {
    _errorMessage = message;
    notifyListeners();
  }

  /// Clears error message
  void _clearError() {
    _errorMessage = null;
    notifyListeners();
  }

  /// Disposes resources
  @override
  void dispose() {
    _databaseService.close();
    super.dispose();
  }
}

/// Enum for different todo filters
enum TodoFilter {
  all,
  active,
  completed,
  overdue,
  today,
}

extension TodoFilterExtension on TodoFilter {
  String get displayName {
    switch (this) {
      case TodoFilter.all:
        return 'All';
      case TodoFilter.active:
        return 'Active';
      case TodoFilter.completed:
        return 'Completed';
      case TodoFilter.overdue:
        return 'Overdue';
      case TodoFilter.today:
        return 'Due Today';
    }
  }

  IconData get icon {
    switch (this) {
      case TodoFilter.all:
        return Icons.list;
      case TodoFilter.active:
        return Icons.radio_button_unchecked;
      case TodoFilter.completed:
        return Icons.check_circle;
      case TodoFilter.overdue:
        return Icons.warning;
      case TodoFilter.today:
        return Icons.today;
    }
  }
}