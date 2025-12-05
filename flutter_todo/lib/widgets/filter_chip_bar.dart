import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/todo_provider.dart';
import '../models/todo.dart';

/// Filter chip bar for filtering todos by different criteria
class FilterChipBar extends StatelessWidget {
  const FilterChipBar({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer<TodoProvider>(
      builder: (context, provider, child) {
        return SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Row(
            children: [
              // Status filters
              ...TodoFilter.values.map((filter) =>
                Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: FilterChip(
                    // label: Row(
                    //   mainAxisSize: MainAxisSize.min,
                    //   children: [
                    //     Icon(
                    //       filter.icon,
                    //       size: 16,
                    //     ),
                    //     const SizedBox(width: 4),
                    //     Text(filter.displayName),
                    //   ],
                    // ),
                    avatar: Icon(filter.icon, size: 16),
                    label: Text(filter.displayName),

                    selected: provider.currentFilter == filter,
                    onSelected: (selected) {
                      if (selected) {
                        provider.setFilter(filter);
                      }
                    },
                    backgroundColor: Theme.of(context).colorScheme.surface,
                    selectedColor: Theme.of(context).colorScheme.primary.withOpacity(0.2),
                    checkmarkColor: Theme.of(context).colorScheme.primary,
                  ),
                ),
              ),
              
              // Divider
              Container(
                height: 32,
                width: 1,
                color: Theme.of(context).colorScheme.outline,
                margin: const EdgeInsets.symmetric(horizontal: 8),
              ),
              
              // Priority filters
              ...Priority.values.map((priority) =>
                Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: FilterChip(
                    label: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Container(
                          width: 12,
                          height: 12,
                          decoration: BoxDecoration(
                            color: Color(priority.colorValue),
                            shape: BoxShape.circle,
                          ),
                        ),

                        const SizedBox(width: 4),
                        Text(priority.displayName),
                      ],
                    ),
                    selected: provider.priorityFilter == priority,
                    onSelected: (selected) {
                      if (selected) {
                        provider.setPriorityFilter(priority);
                      } else {
                        provider.setPriorityFilter(null);
                      }
                    },
                    backgroundColor: Theme.of(context).colorScheme.surface,
                    selectedColor: Color(priority.colorValue).withOpacity(0.2),
                    checkmarkColor: Color(priority.colorValue),
                  ),
                ),
              ),
              
              // Clear filters button
              if (provider.currentFilter != TodoFilter.all || provider.priorityFilter != null)
                Padding(
                  padding: const EdgeInsets.only(left: 8),
                  child: ActionChip(
                    label: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          Icons.clear,
                          size: 16,
                          color: Theme.of(context).colorScheme.error,
                        ),
                        const SizedBox(width: 4),
                        Text(
                          'Clear',
                          style: TextStyle(
                            color: Theme.of(context).colorScheme.error,
                          ),
                        ),
                      ],
                    ),
                    onPressed: provider.clearFilters,
                    backgroundColor: Theme.of(context).colorScheme.error.withOpacity(0.1),
                  ),
                ),
            ],
          ),
        );
      },
    );
  }
}

// import 'package:flutter/material.dart';
// import 'package:provider/provider.dart';
// import '../providers/todo_provider.dart';
// import '../models/todo.dart';
//
// /// Filter chip bar for filtering todos by different criteria
// class FilterChipBar extends StatelessWidget {
//   const FilterChipBar({super.key});
//
//   @override
//   Widget build(BuildContext context) {
//     return Consumer<TodoProvider>(
//       builder: (context, provider, child) {
//         return SingleChildScrollView(
//           scrollDirection: Axis.horizontal,
//           padding: const EdgeInsets.symmetric(horizontal: 16),
//           child: Row(
//             children: [
//               // =========================
//               // STATUS FILTER CHIPS
//               // =========================
//               ...TodoFilter.values.map(
//                 (filter) => Padding(
//                   padding: const EdgeInsets.only(right: 8),
//                   child: FilterChip(
//                     avatar: Icon(
//                       filter.icon,
//                       size: 16,
//                     ),
//                     label: Text(filter.displayName),
//                     selected: provider.currentFilter == filter,
//                     onSelected: (selected) {
//                       if (selected) {
//                         provider.setFilter(filter);
//                       }
//                     },
//                     backgroundColor:
//                         Theme.of(context).colorScheme.surface,
//                     selectedColor: Theme.of(context)
//                         .colorScheme
//                         .primary
//                         .withOpacity(0.2),
//                     checkmarkColor:
//                         Theme.of(context).colorScheme.primary,
//                   ),
//                 ),
//               ),
//
//               // =========================
//               // DIVIDER
//               // =========================
//               Container(
//                 height: 32,
//                 width: 1,
//                 color: Theme.of(context).colorScheme.outline,
//                 margin: const EdgeInsets.symmetric(horizontal: 8),
//               ),
//
//               // =========================
//               // PRIORITY FILTER CHIPS
//               // =========================
//               ...Priority.values.map(
//                 (priority) => Padding(
//                   padding: const EdgeInsets.only(right: 8),
//                   child: FilterChip(
//                     avatar: CircleAvatar(
//                       radius: 6,
//                       backgroundColor:
//                           Color(priority.colorValue),
//                     ),
//                     label: Text(priority.displayName),
//                     selected:
//                         provider.priorityFilter == priority,
//                     onSelected: (selected) {
//                       if (selected) {
//                         provider.setPriorityFilter(priority);
//                       } else {
//                         provider.setPriorityFilter(null);
//                       }
//                     },
//                     backgroundColor:
//                         Theme.of(context).colorScheme.surface,
//                     selectedColor:
//                         Color(priority.colorValue).withOpacity(0.2),
//                     checkmarkColor:
//                         Color(priority.colorValue),
//                   ),
//                 ),
//               ),
//
//               // =========================
//               // CLEAR FILTER BUTTON
//               // =========================
//               if (provider.currentFilter != TodoFilter.all ||
//                   provider.priorityFilter != null)
//                 Padding(
//                   padding: const EdgeInsets.only(left: 8),
//                   child: ActionChip(
//                     avatar: Icon(
//                       Icons.clear,
//                       size: 16,
//                       color:
//                           Theme.of(context).colorScheme.error,
//                     ),
//                     label: Text(
//                       'Clear',
//                       style: TextStyle(
//                         color: Theme.of(context)
//                             .colorScheme
//                             .error,
//                       ),
//                     ),
//                     onPressed: provider.clearFilters,
//                     backgroundColor: Theme.of(context)
//                         .colorScheme
//                         .error
//                         .withOpacity(0.1),
//                   ),
//                 ),
//             ],
//           ),
//         );
//       },
//     );
//   }
// }
