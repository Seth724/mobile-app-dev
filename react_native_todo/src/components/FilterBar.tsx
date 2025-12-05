import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Priority, TodoFilter, getPriorityColor, getPriorityLabel } from '../types/Todo';

interface FilterBarProps {
  activeFilter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ activeFilter, onFilterChange }) => {
  const FilterChip: React.FC<{
    label: string;
    icon: string;
    isActive: boolean;
    onPress: () => void;
    color?: string;
  }> = ({ label, icon, isActive, onPress, color = '#2196F3' }) => (
    <TouchableOpacity
      style={[
        styles.filterChip,
        isActive && { ...styles.activeChip, borderColor: color, backgroundColor: `${color}15` },
      ]}
      onPress={onPress}
    >
      <Ionicons
        name={icon as any}
        size={16}
        color={isActive ? color : '#6b7280'}
        style={styles.chipIcon}
      />
      <Text
        style={[
          styles.chipText,
          isActive && { color, fontWeight: '600' },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  const handleCompletionFilter = (completed?: boolean) => {
    onFilterChange({
      ...activeFilter,
      completed: activeFilter.completed === completed ? undefined : completed,
    });
  };

  const handlePriorityFilter = (priority?: Priority) => {
    onFilterChange({
      ...activeFilter,
      priority: activeFilter.priority === priority ? undefined : priority,
    });
  };

  const clearAllFilters = () => {
    onFilterChange({ search: activeFilter.search });
  };

  const hasActiveFilters = activeFilter.completed !== undefined || activeFilter.priority !== undefined;

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Completion Status Filters */}
        <FilterChip
          label="All"
          icon="list-outline"
          isActive={!hasActiveFilters}
          onPress={clearAllFilters}
        />
        
        <FilterChip
          label="Pending"
          icon="time-outline"
          isActive={activeFilter.completed === false}
          onPress={() => handleCompletionFilter(false)}
          color="#FF9800"
        />
        
        <FilterChip
          label="Completed"
          icon="checkmark-circle-outline"
          isActive={activeFilter.completed === true}
          onPress={() => handleCompletionFilter(true)}
          color="#4CAF50"
        />

        {/* Separator */}
        <View style={styles.separator} />

        {/* Priority Filters */}
        <FilterChip
          label="High"
          icon="arrow-up-circle-outline"
          isActive={activeFilter.priority === Priority.HIGH}
          onPress={() => handlePriorityFilter(Priority.HIGH)}
          color={getPriorityColor(Priority.HIGH)}
        />
        
        <FilterChip
          label="Medium"
          icon="remove-circle-outline"
          isActive={activeFilter.priority === Priority.MEDIUM}
          onPress={() => handlePriorityFilter(Priority.MEDIUM)}
          color={getPriorityColor(Priority.MEDIUM)}
        />
        
        <FilterChip
          label="Low"
          icon="arrow-down-circle-outline"
          isActive={activeFilter.priority === Priority.LOW}
          onPress={() => handlePriorityFilter(Priority.LOW)}
          color={getPriorityColor(Priority.LOW)}
        />
      </ScrollView>

      {hasActiveFilters && (
        <TouchableOpacity style={styles.clearButton} onPress={clearAllFilters}>
          <Ionicons name="close" size={16} color="#6b7280" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  scrollContent: {
    paddingRight: 16,
    alignItems: 'center',
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  activeChip: {
    borderWidth: 1,
  },
  chipIcon: {
    marginRight: 4,
  },
  chipText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  separator: {
    width: 1,
    height: 24,
    backgroundColor: '#e5e7eb',
    marginHorizontal: 8,
  },
  clearButton: {
    padding: 8,
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
});

export default FilterBar;