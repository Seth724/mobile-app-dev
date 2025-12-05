import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface EmptyStateProps {
  hasFilter: boolean;
}

const EmptyState: React.FC<EmptyStateProps> = ({ hasFilter }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons
          name={hasFilter ? "filter-outline" : "checkmark-done-outline"}
          size={64}
          color="#d1d5db"
        />
      </View>
      
      <Text style={styles.title}>
        {hasFilter ? 'No matching tasks' : 'No tasks yet'}
      </Text>
      
      <Text style={styles.description}>
        {hasFilter
          ? 'Try adjusting your search or filter criteria'
          : 'Add your first task to get started with organizing your day'
        }
      </Text>

      {!hasFilter && (
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>Quick tips:</Text>
          <Text style={styles.tipText}>• Tap the + button to add a new task</Text>
          <Text style={styles.tipText}>• Set priorities to stay organized</Text>
          <Text style={styles.tipText}>• Add due dates to track deadlines</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  tipsContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default EmptyState;