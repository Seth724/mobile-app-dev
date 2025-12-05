import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Todo, Priority, getPriorityColor, getPriorityLabel } from '../types/Todo';
import { useTodos } from '../context/TodoContext';

interface EditTodoModalProps {
  todo: Todo;
  visible: boolean;
  onClose: () => void;
}

const EditTodoModal: React.FC<EditTodoModalProps> = ({ todo, visible, onClose }) => {
  const { updateTodo } = useTodos();
  const [text, setText] = useState(todo.text);
  const [priority, setPriority] = useState(todo.priority);
  const [dueDate, setDueDate] = useState<Date | undefined>(todo.dueDate ? new Date(todo.dueDate) : undefined);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (visible) {
      setText(todo.text);
      setPriority(todo.priority);
      setDueDate(todo.dueDate ? new Date(todo.dueDate) : undefined);
    }
  }, [visible, todo]);

  const handleClose = () => {
    setShowDatePicker(false);
    onClose();
  };

  const handleSubmit = async () => {
    if (!text.trim()) {
      Alert.alert('Error', 'Please enter a task description.');
      return;
    }

    setIsLoading(true);
    try {
      await updateTodo(todo.id, {
        text: text.trim(),
        priority,
        dueDate,
      });
      
      handleClose();
    } catch (error) {
      Alert.alert('Error', 'Failed to update task. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const PriorityButton: React.FC<{ priorityLevel: Priority }> = ({ priorityLevel }) => (
    <TouchableOpacity
      style={[
        styles.priorityButton,
        priority === priorityLevel && styles.selectedPriorityButton,
        { borderColor: getPriorityColor(priorityLevel) },
      ]}
      onPress={() => setPriority(priorityLevel)}
    >
      <View
        style={[
          styles.priorityDot,
          { backgroundColor: getPriorityColor(priorityLevel) },
        ]}
      />
      <Text
        style={[
          styles.priorityButtonText,
          priority === priorityLevel && styles.selectedPriorityText,
          { color: priority === priorityLevel ? getPriorityColor(priorityLevel) : '#6b7280' },
        ]}
      >
        {getPriorityLabel(priorityLevel)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <Ionicons name="close" size={24} color="#6b7280" />
          </TouchableOpacity>
          <Text style={styles.title}>Edit Task</Text>
          <TouchableOpacity
            style={[styles.saveButton, !text.trim() && styles.disabledButton]}
            onPress={handleSubmit}
            disabled={!text.trim() || isLoading}
          >
            <Text style={[styles.saveButtonText, !text.trim() && styles.disabledButtonText]}>
              {isLoading ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Task Status */}
          <View style={styles.statusContainer}>
            <View style={styles.statusBadge}>
              <Ionicons 
                name={todo.completed ? "checkmark-circle" : "time-outline"} 
                size={16} 
                color={todo.completed ? "#4CAF50" : "#FF9800"} 
              />
              <Text style={[styles.statusText, { color: todo.completed ? "#4CAF50" : "#FF9800" }]}>
                {todo.completed ? 'Completed' : 'Pending'}
              </Text>
            </View>
          </View>

          {/* Task Input */}
          <View style={styles.section}>
            <Text style={styles.label}>Task Description</Text>
            <TextInput
              style={styles.textInput}
              value={text}
              onChangeText={setText}
              placeholder="What needs to be done?"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              maxLength={200}
            />
            <Text style={styles.characterCount}>{text.length}/200</Text>
          </View>

          {/* Priority Selection */}
          <View style={styles.section}>
            <Text style={styles.label}>Priority</Text>
            <View style={styles.priorityContainer}>
              <PriorityButton priorityLevel={Priority.LOW} />
              <PriorityButton priorityLevel={Priority.MEDIUM} />
              <PriorityButton priorityLevel={Priority.HIGH} />
            </View>
          </View>

          {/* Due Date */}
          <View style={styles.section}>
            <Text style={styles.label}>Due Date</Text>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={20} color="#6b7280" />
              <Text style={styles.dateButtonText}>
                {dueDate ? formatDate(dueDate) : 'Set due date'}
              </Text>
              {dueDate && (
                <TouchableOpacity
                  style={styles.clearDateButton}
                  onPress={() => setDueDate(undefined)}
                >
                  <Ionicons name="close-circle" size={20} color="#6b7280" />
                </TouchableOpacity>
              )}
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={dueDate || new Date()}
                mode="date"
                display="default"
                onChange={handleDateChange}
                minimumDate={new Date()}
              />
            )}
          </View>

          {/* Task Info */}
          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>Task Information</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Created:</Text>
              <Text style={styles.infoValue}>
                {new Date(todo.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  closeButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  saveButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  disabledButton: {
    backgroundColor: '#d1d5db',
  },
  saveButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  disabledButtonText: {
    color: '#9ca3af',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  statusContainer: {
    marginTop: 16,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    marginTop: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1f2937',
    minHeight: 80,
  },
  characterCount: {
    textAlign: 'right',
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  priorityButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  selectedPriorityButton: {
    backgroundColor: '#f8f9ff',
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  priorityButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  selectedPriorityText: {
    fontWeight: '600',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  dateButtonText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#374151',
  },
  clearDateButton: {
    padding: 4,
  },
  infoContainer: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
    marginBottom: 32,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 13,
    color: '#6b7280',
  },
  infoValue: {
    fontSize: 13,
    color: '#1f2937',
    fontWeight: '500',
  },
});

export default EditTodoModal;