import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/todo_provider.dart';
import '../models/todo.dart';
import '../widgets/todo_item.dart';
import '../widgets/stats_card.dart';
import '../widgets/filter_chip_bar.dart';
import '../widgets/search_bar_widget.dart';
import 'add_edit_todo_screen.dart';

/// Home screen displaying the main todo list interface
/// Features statistics, filtering, search, and todo list
class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen>
    with TickerProviderStateMixin {
  late AnimationController _fabAnimationController;
  late AnimationController _listAnimationController;
  final ScrollController _scrollController = ScrollController();
  bool _showFab = true;

  @override
  void initState() {
    super.initState();
    
    _fabAnimationController = AnimationController(
      duration: const Duration(milliseconds: 300),
      vsync: this,
    );
    
    _listAnimationController = AnimationController(
      duration: const Duration(milliseconds: 600),
      vsync: this,
    );
    
    _scrollController.addListener(_onScroll);
    
    // Initialize provider and start animations
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<TodoProvider>().init();
      _fabAnimationController.forward();
      _listAnimationController.forward();
    });
  }

  @override
  void dispose() {
    _fabAnimationController.dispose();
    _listAnimationController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  void _onScroll() {
    if (_scrollController.offset > 50 && _showFab) {
      setState(() {
        _showFab = false;
      });
      _fabAnimationController.reverse();
    } else if (_scrollController.offset <= 50 && !_showFab) {
      setState(() {
        _showFab = true;
      });
      _fabAnimationController.forward();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Theme.of(context).colorScheme.background,
      body: SafeArea(
        child: Column(
          children: [
            // App Bar
            _buildAppBar(),
            
            // Content
            Expanded(
              child: RefreshIndicator(
                onRefresh: () => context.read<TodoProvider>().loadTodos(),
                child: CustomScrollView(
                  controller: _scrollController,
                  slivers: [
                    // Statistics Section
                    SliverToBoxAdapter(
                      child: SlideTransition(
                        position: Tween<Offset>(
                          begin: const Offset(0, -0.5),
                          end: Offset.zero,
                        ).animate(CurvedAnimation(
                          parent: _listAnimationController,
                          curve: Curves.easeOutBack,
                        )),
                        child: const Padding(
                          padding: EdgeInsets.all(16),
                          child: StatsCard(),
                        ),
                      ),
                    ),
                    
                    // Search Bar
                    SliverToBoxAdapter(
                      child: FadeTransition(
                        opacity: _listAnimationController,
                        child: const Padding(
                          padding: EdgeInsets.symmetric(horizontal: 16),
                          child: SearchBarWidget(),
                        ),
                      ),
                    ),
                    
                    const SliverToBoxAdapter(
                      child: SizedBox(height: 16),
                    ),
                    
                    // Filter Chips
                    SliverToBoxAdapter(
                      child: SlideTransition(
                        position: Tween<Offset>(
                          begin: const Offset(-1, 0),
                          end: Offset.zero,
                        ).animate(CurvedAnimation(
                          parent: _listAnimationController,
                          curve: const Interval(0.2, 1, curve: Curves.easeOut),
                        )),
                        child: const FilterChipBar(),
                      ),
                    ),
                    
                    const SliverToBoxAdapter(
                      child: SizedBox(height: 16),
                    ),
                    
                    // Todo List
                    _buildTodoList(),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
      
      // Floating Action Button
      floatingActionButton: ScaleTransition(
        scale: _fabAnimationController,
        child: FloatingActionButton.extended(
          onPressed: _navigateToAddTodo,
          icon: const Icon(Icons.add),
          label: const Text('Add Task'),
          elevation: 8,
        ),
      ),
    );
  }

  Widget _buildAppBar() {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.background,
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.05),
            blurRadius: 10,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Row(
        children: [
          // App Title
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                FadeTransition(
                  opacity: _listAnimationController,
                  child: Text(
                    'My Tasks',
                    style: Theme.of(context).textTheme.displaySmall,
                  ),
                ),
                SlideTransition(
                  position: Tween<Offset>(
                    begin: const Offset(-0.5, 0),
                    end: Offset.zero,
                  ).animate(CurvedAnimation(
                    parent: _listAnimationController,
                    curve: const Interval(0.3, 1, curve: Curves.easeOut),
                  )),
                  child: Text(
                    'Stay organized and productive',
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                ),
              ],
            ),
          ),
          
          // Menu Button
          ScaleTransition(
            scale: _listAnimationController,
            child: IconButton(
              onPressed: _showMenu,
              icon: const Icon(Icons.more_vert),
              style: IconButton.styleFrom(
                backgroundColor: Theme.of(context).colorScheme.surface,
                foregroundColor: Theme.of(context).colorScheme.onSurface,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTodoList() {
    return Consumer<TodoProvider>(
      builder: (context, provider, child) {
        if (provider.isLoading) {
          return const SliverFillRemaining(
            child: Center(
              child: CircularProgressIndicator(),
            ),
          );
        }
        
        if (provider.errorMessage != null) {
          return SliverFillRemaining(
            child: Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(
                    Icons.error_outline,
                    size: 64,
                    color: Theme.of(context).colorScheme.error,
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'Oops! Something went wrong',
                    style: Theme.of(context).textTheme.headlineSmall,
                  ),
                  const SizedBox(height: 8),
                  Text(
                    provider.errorMessage!,
                    style: Theme.of(context).textTheme.bodyMedium,
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 24),
                  ElevatedButton(
                    onPressed: provider.loadTodos,
                    child: const Text('Try Again'),
                  ),
                ],
              ),
            ),
          );
        }
        
        if (provider.todos.isEmpty) {
          return SliverFillRemaining(
            child: _buildEmptyState(),
          );
        }
        
        return SliverPadding(
          padding: const EdgeInsets.fromLTRB(16, 0, 16, 100),
          sliver: SliverList(
            delegate: SliverChildBuilderDelegate(
              (context, index) {
                final todo = provider.todos[index];
                return SlideTransition(
                  position: Tween<Offset>(
                    begin: const Offset(1, 0),
                    end: Offset.zero,
                  ).animate(CurvedAnimation(
                    parent: _listAnimationController,
                    curve: Interval(
                      (index * 0.1).clamp(0, 0.8),
                      ((index * 0.1) + 0.2).clamp(0.2, 1),
                      curve: Curves.easeOut,
                    ),
                  )),
                  child: Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: TodoItem(
                      todo: todo,
                      onTap: () => _navigateToEditTodo(todo),
                      onToggle: () => provider.toggleTodoComplete(todo),
                      onDelete: () => _deleteTodo(todo),
                    ),
                  ),
                );
              },
              childCount: provider.todos.length,
            ),
          ),
        );
      },
    );
  }

  Widget _buildEmptyState() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          FadeTransition(
            opacity: _listAnimationController,
            child: Container(
              padding: const EdgeInsets.all(24),
              decoration: BoxDecoration(
                color: Theme.of(context).colorScheme.primary.withOpacity(0.1),
                shape: BoxShape.circle,
              ),
              child: Icon(
                Icons.task_alt,
                size: 64,
                color: Theme.of(context).colorScheme.primary,
              ),
            ),
          ),
          const SizedBox(height: 24),
          SlideTransition(
            position: Tween<Offset>(
              begin: const Offset(0, 0.5),
              end: Offset.zero,
            ).animate(CurvedAnimation(
              parent: _listAnimationController,
              curve: const Interval(0.5, 1, curve: Curves.easeOut),
            )),
            child: Text(
              'No tasks yet!',
              style: Theme.of(context).textTheme.headlineMedium,
            ),
          ),
          const SizedBox(height: 8),
          FadeTransition(
            opacity: CurvedAnimation(
              parent: _listAnimationController,
              curve: const Interval(0.7, 1),
            ),
            child: Text(
              'Add your first task to get started',
              style: Theme.of(context).textTheme.bodyMedium,
            ),
          ),
          const SizedBox(height: 32),
          ScaleTransition(
            scale: CurvedAnimation(
              parent: _listAnimationController,
              curve: const Interval(0.8, 1, curve: Curves.elasticOut),
            ),
            child: ElevatedButton.icon(
              onPressed: _navigateToAddTodo,
              icon: const Icon(Icons.add),
              label: const Text('Add Your First Task'),
            ),
          ),
        ],
      ),
    );
  }

  void _navigateToAddTodo() {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) => const AddEditTodoScreen(),
      ),
    );
  }

  void _navigateToEditTodo(Todo todo) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) => AddEditTodoScreen(todo: todo),
      ),
    );
  }

  void _deleteTodo(Todo todo) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Delete Task'),
        content: Text('Are you sure you want to delete "${todo.title}"?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () {
              context.read<TodoProvider>().deleteTodo(todo);
              Navigator.pop(context);
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: Theme.of(context).colorScheme.error,
            ),
            child: const Text('Delete'),
          ),
        ],
      ),
    );
  }

  void _showMenu() {
    showModalBottomSheet(
      context: context,
      builder: (context) => Container(
        padding: const EdgeInsets.all(16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ListTile(
              leading: const Icon(Icons.clear_all),
              title: const Text('Clear Completed'),
              onTap: () {
                context.read<TodoProvider>().deleteCompletedTodos();
                Navigator.pop(context);
              },
            ),
            ListTile(
              leading: const Icon(Icons.refresh),
              title: const Text('Refresh'),
              onTap: () {
                context.read<TodoProvider>().loadTodos();
                Navigator.pop(context);
              },
            ),
          ],
        ),
      ),
    );
  }
}