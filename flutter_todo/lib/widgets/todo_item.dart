import 'package:flutter/material.dart';
import 'package:flutter_staggered_animations/flutter_staggered_animations.dart';
import '../models/todo.dart';

/// Individual todo item widget with interactive features
/// Displays todo information with completion toggle, priority indicator, and actions
class TodoItem extends StatelessWidget {
  final Todo todo;
  final VoidCallback? onTap;
  final VoidCallback? onToggle;
  final VoidCallback? onDelete;

  const TodoItem({
    super.key,
    required this.todo,
    this.onTap,
    this.onToggle,
    this.onDelete,
  });

  @override
  Widget build(BuildContext context) {
    return AnimationConfiguration.staggeredList(
      position: 0,
      child: SlideAnimation(
        verticalOffset: 50.0,
        child: FadeInAnimation(
          child: Card(
            elevation: todo.isCompleted ? 1 : 3,
            margin: EdgeInsets.zero,
            child: InkWell(
              onTap: onTap,
              borderRadius: BorderRadius.circular(12),
              child: Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(
                    color: todo.isOverdue 
                        ? Theme.of(context).colorScheme.error.withOpacity(0.3)
                        : Colors.transparent,
                    width: 2,
                  ),
                ),
                child: Row(
                  children: [
                    // Completion Checkbox
                    _buildCheckbox(context),
                    
                    const SizedBox(width: 12),
                    
                    // Todo Content
                    Expanded(
                      child: _buildContent(context),
                    ),
                    
                    // Priority Indicator
                    _buildPriorityIndicator(context),
                    
                    const SizedBox(width: 8),
                    
                    // Actions
                    _buildActions(context),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildCheckbox(BuildContext context) {
    return GestureDetector(
      onTap: onToggle,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        width: 24,
        height: 24,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          border: Border.all(
            color: todo.isCompleted
                ? Theme.of(context).colorScheme.primary
                : Theme.of(context).colorScheme.outline,
            width: 2,
          ),
          color: todo.isCompleted
              ? Theme.of(context).colorScheme.primary
              : Colors.transparent,
        ),
        child: todo.isCompleted
            ? Icon(
                Icons.check,
                size: 16,
                color: Theme.of(context).colorScheme.onPrimary,
              )
            : null,
      ),
    );
  }

  Widget _buildContent(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Title
        Text(
          todo.title,
          style: Theme.of(context).textTheme.titleMedium?.copyWith(
            decoration: todo.isCompleted
                ? TextDecoration.lineThrough
                : TextDecoration.none,
            color: todo.isCompleted
                ? Theme.of(context).colorScheme.onSurface.withOpacity(0.6)
                : Theme.of(context).colorScheme.onSurface,
          ),
          maxLines: 2,
          overflow: TextOverflow.ellipsis,
        ),
        
        // Description (if not empty)
        if (todo.description.isNotEmpty) ...[
          const SizedBox(height: 4),
          Text(
            todo.description,
            style: Theme.of(context).textTheme.bodySmall?.copyWith(
              decoration: todo.isCompleted
                  ? TextDecoration.lineThrough
                  : TextDecoration.none,
            ),
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
          ),
        ],
        
        // Status indicators
        const SizedBox(height: 8),
        _buildStatusRow(context),
      ],
    );
  }

  Widget _buildStatusRow(BuildContext context) {
    final List<Widget> statusItems = [];
    
    // Due date indicator
    if (todo.dueDate != null) {
      final isToday = todo.isDueToday;
      final isOverdue = todo.isOverdue;
      
      Color statusColor = Theme.of(context).colorScheme.outline;
      IconData statusIcon = Icons.schedule;
      String statusText = _formatDueDate(todo.dueDate!);
      
      if (isOverdue) {
        statusColor = Theme.of(context).colorScheme.error;
        statusIcon = Icons.warning;
        statusText = 'Overdue';
      } else if (isToday) {
        statusColor = Theme.of(context).colorScheme.secondary;
        statusIcon = Icons.today;
        statusText = 'Due today';
      }
      
      statusItems.add(
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
          decoration: BoxDecoration(
            color: statusColor.withOpacity(0.1),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(
                statusIcon,
                size: 12,
                color: statusColor,
              ),
              const SizedBox(width: 4),
              Text(
                statusText,
                style: Theme.of(context).textTheme.labelSmall?.copyWith(
                  color: statusColor,
                  fontWeight: FontWeight.w500,
                ),
              ),
            ],
          ),
        ),
      );
    }
    
    // Created date
    statusItems.add(
      Text(
        'Created ${_formatCreatedDate(todo.createdAt)}',
        style: Theme.of(context).textTheme.labelSmall?.copyWith(
          color: Theme.of(context).colorScheme.outline,
        ),
      ),
    );
    
    return Wrap(
      spacing: 8,
      children: statusItems,
    );
  }

  Widget _buildPriorityIndicator(BuildContext context) {
    return Container(
      width: 4,
      height: 40,
      decoration: BoxDecoration(
        color: Color(todo.priority.colorValue),
        borderRadius: BorderRadius.circular(2),
      ),
    );
  }

  Widget _buildActions(BuildContext context) {
    return PopupMenuButton<String>(
      icon: Icon(
        Icons.more_vert,
        color: Theme.of(context).colorScheme.onSurface.withOpacity(0.6),
        size: 20,
      ),
      onSelected: (value) {
        switch (value) {
          case 'edit':
            onTap?.call();
            break;
          case 'delete':
            onDelete?.call();
            break;
          case 'toggle':
            onToggle?.call();
            break;
        }
      },
      itemBuilder: (context) => [
        PopupMenuItem(
          value: 'edit',
          child: Row(
            children: [
              Icon(
                Icons.edit,
                size: 18,
                color: Theme.of(context).colorScheme.onSurface,
              ),
              const SizedBox(width: 8),
              const Text('Edit'),
            ],
          ),
        ),
        PopupMenuItem(
          value: 'toggle',
          child: Row(
            children: [
              Icon(
                todo.isCompleted ? Icons.undo : Icons.check,
                size: 18,
                color: Theme.of(context).colorScheme.onSurface,
              ),
              const SizedBox(width: 8),
              Text(todo.isCompleted ? 'Mark Incomplete' : 'Mark Complete'),
            ],
          ),
        ),
        PopupMenuItem(
          value: 'delete',
          child: Row(
            children: [
              Icon(
                Icons.delete,
                size: 18,
                color: Theme.of(context).colorScheme.error,
              ),
              const SizedBox(width: 8),
              Text(
                'Delete',
                style: TextStyle(
                  color: Theme.of(context).colorScheme.error,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  String _formatDueDate(DateTime dueDate) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final tomorrow = today.add(const Duration(days: 1));
    final dateOnly = DateTime(dueDate.year, dueDate.month, dueDate.day);
    
    if (dateOnly == today) {
      return 'Today';
    } else if (dateOnly == tomorrow) {
      return 'Tomorrow';
    } else if (dateOnly.isBefore(today)) {
      final difference = today.difference(dateOnly).inDays;
      return '$difference day${difference == 1 ? '' : 's'} ago';
    } else {
      final difference = dateOnly.difference(today).inDays;
      return 'In $difference day${difference == 1 ? '' : 's'}';
    }
  }

  String _formatCreatedDate(DateTime createdAt) {
    final now = DateTime.now();
    final difference = now.difference(createdAt);
    
    if (difference.inDays > 0) {
      return '${difference.inDays} day${difference.inDays == 1 ? '' : 's'} ago';
    } else if (difference.inHours > 0) {
      return '${difference.inHours} hour${difference.inHours == 1 ? '' : 's'} ago';
    } else if (difference.inMinutes > 0) {
      return '${difference.inMinutes} minute${difference.inMinutes == 1 ? '' : 's'} ago';
    } else {
      return 'Just now';
    }
  }
}