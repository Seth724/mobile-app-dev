import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Todo, Priority, getPriorityColor, getPriorityLabel } from '../types/Todo';
import { useTodos } from '../context/TodoContext';
import EditTodoModal from './EditTodoModal';

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const { toggleTodo, deleteTodo } = useTodos();
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  const handleToggleComplete = async () => {
    // Animate the press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    await toggleTodo(todo.id);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTodo(todo.id),
        },
      ]
    );
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return `Overdue by ${Math.abs(diffDays)} day${Math.abs(diffDays) > 1 ? 's' : ''}`;
    } else if (diffDays === 0) {
      return 'Due today';
    } else if (diffDays === 1) {
      return 'Due tomorrow';
    } else {
      return `Due in ${diffDays} days`;
    }
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <View style={[styles.todoCard, todo.completed && styles.completedCard]}>
        {/* Priority Indicator */}
        <View
          style={[
            styles.priorityIndicator,
            { backgroundColor: getPriorityColor(todo.priority) },
          ]}
        />

        <View style={styles.content}>
          {/* Main Content */}
          <View style={styles.mainContent}>
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={handleToggleComplete}
            >
              <View
                style={[
                  styles.checkbox,
                  todo.completed && styles.checkedBox,
                  { borderColor: getPriorityColor(todo.priority) },
                ]}
              >
                {todo.completed && (
                  <Ionicons
                    name="checkmark"
                    size={16}
                    color="white"
                  />
                )}
              </View>
            </TouchableOpacity>

            <View style={styles.textContent}>
              <Text
                style={[
                  styles.todoText,
                  todo.completed && styles.completedText,
                ]}
                numberOfLines={2}
              >
                {todo.text}
              </Text>

              <View style={styles.metaInfo}>
                <View style={styles.priorityBadge}>
                  <Text
                    style={[
                      styles.priorityText,
                      { color: getPriorityColor(todo.priority) },
                    ]}
                  >
                    {getPriorityLabel(todo.priority)}
                  </Text>
                </View>

                {todo.dueDate && (
                  <Text
                    style={[
                      styles.dueDateText,
                      isOverdue && styles.overdueText,
                    ]}
                  >
                    {formatDate(new Date(todo.dueDate))}
                  </Text>
                )}
              </View>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => setIsEditModalVisible(true)}
            >
              <Ionicons name="create-outline" size={20} color="#6b7280" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleDelete}
            >
              <Ionicons name="trash-outline" size={20} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Edit Modal */}
      <EditTodoModal
        todo={todo}
        visible={isEditModalVisible}
        onClose={() => setIsEditModalVisible(false)}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  todoCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    overflow: 'hidden',
  },
  completedCard: {
    opacity: 0.7,
  },
  priorityIndicator: {
    height: 4,
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkboxContainer: {
    marginRight: 12,
    paddingTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedBox: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  textContent: {
    flex: 1,
  },
  todoText: {
    fontSize: 16,
    color: '#1f2937',
    marginBottom: 8,
    lineHeight: 22,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  priorityBadge: {
    marginRight: 12,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  dueDateText: {
    fontSize: 12,
    color: '#6b7280',
  },
  overdueText: {
    color: '#ef4444',
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    marginLeft: 4,
  },
});

export default TodoItem;