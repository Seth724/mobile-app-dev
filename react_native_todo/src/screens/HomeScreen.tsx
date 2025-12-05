import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTodos } from '../context/TodoContext';
import { Priority, TodoFilter } from '../types/Todo';
import TodoItem from '../components/TodoItem';
import AddTodoModal from '../components/AddTodoModal';
import FilterBar from '../components/FilterBar';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';

const HomeScreen: React.FC = () => {
  const { state, loadTodos, clearCompleted, setFilter, getFilteredTodos } = useTodos();
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const filteredTodos = useMemo(() => getFilteredTodos(), [state.todos, state.filter]);

  const completedCount = useMemo(
    () => state.todos.filter(todo => todo.completed).length,
    [state.todos]
  );

  const pendingCount = useMemo(
    () => state.todos.filter(todo => !todo.completed).length,
    [state.todos]
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTodos();
    setRefreshing(false);
  };

  const handleClearCompleted = () => {
    if (completedCount === 0) {
      Alert.alert('No Completed Tasks', 'There are no completed tasks to clear.');
      return;
    }

    Alert.alert(
      'Clear Completed Tasks',
      `Are you sure you want to delete ${completedCount} completed task(s)?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => clearCompleted(),
        },
      ]
    );
  };

  const handleFilterChange = (filter: TodoFilter) => {
    setFilter(filter);
  };

  const renderTodo = ({ item }: { item: any }) => (
    <TodoItem todo={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{state.todos.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, styles.pendingNumber]}>{pendingCount}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, styles.completedNumber]}>{completedCount}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </View>

      {/* Search Bar */}
      <SearchBar
        value={state.filter.search || ''}
        onChangeText={(text) => handleFilterChange({ ...state.filter, search: text })}
      />

      {/* Filter Bar */}
      <FilterBar
        activeFilter={state.filter}
        onFilterChange={handleFilterChange}
      />

      {/* Todo List */}
      <View style={styles.listContainer}>
        {filteredTodos.length === 0 ? (
          <ScrollView
            contentContainerStyle={styles.emptyContainer}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          >
            <EmptyState
              hasFilter={
                !!(state.filter.search ||
                state.filter.priority ||
                state.filter.completed !== undefined)
              }
            />
          </ScrollView>
        ) : (
          <FlatList
            data={filteredTodos}
            renderItem={renderTodo}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          />
        )}
      </View>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        {completedCount > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearCompleted}
          >
            <Ionicons name="trash-outline" size={20} color="#FF5722" />
            <Text style={styles.clearButtonText}>
              Clear Completed ({completedCount})
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setIsAddModalVisible(true)}
      >
        <Ionicons name="add" size={24} color="white" />
      </TouchableOpacity>

      {/* Add Todo Modal */}
      <AddTodoModal
        visible={isAddModalVisible}
        onClose={() => setIsAddModalVisible(false)}
      />

      {/* Loading Overlay */}
      {state.isLoading && (
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  pendingNumber: {
    color: '#FF9800',
  },
  completedNumber: {
    color: '#4CAF50',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 80,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  bottomActions: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF5722',
  },
  clearButtonText: {
    color: '#FF5722',
    marginLeft: 8,
    fontWeight: '600',
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2196F3',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;