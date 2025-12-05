import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTodos } from '../context/TodoContext';
import { Priority, getPriorityColor, getPriorityLabel } from '../types/Todo';

const { width: screenWidth } = Dimensions.get('window');

const StatsScreen: React.FC = () => {
  const { state, getStats } = useTodos();
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    priorityStats: {
      [Priority.HIGH]: 0,
      [Priority.MEDIUM]: 0,
      [Priority.LOW]: 0,
    },
  });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, [state.todos]);

  const loadStats = async () => {
    const statsData = await getStats();
    setStats(statsData);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  const completionRate = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;

  const PriorityBar: React.FC<{ priority: Priority; count: number }> = ({
    priority,
    count,
  }) => {
    const maxCount = Math.max(...Object.values(stats.priorityStats));
    const barWidth = maxCount > 0 ? (count / maxCount) * (screenWidth - 120) : 0;

    return (
      <View style={styles.priorityItem}>
        <View style={styles.priorityHeader}>
          <View style={styles.priorityLabelContainer}>
            <View
              style={[
                styles.priorityDot,
                { backgroundColor: getPriorityColor(priority) },
              ]}
            />
            <Text style={styles.priorityLabel}>{getPriorityLabel(priority)}</Text>
          </View>
          <Text style={styles.priorityCount}>{count}</Text>
        </View>
        <View style={styles.progressBarContainer}>
          <View
            style={[
              styles.progressBar,
              {
                width: barWidth,
                backgroundColor: getPriorityColor(priority),
              },
            ]}
          />
        </View>
      </View>
    );
  };

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: string;
    color: string;
    subtitle?: string;
  }> = ({ title, value, icon, color, subtitle }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statCardHeader}>
        <Ionicons name={icon as any} size={24} color={color} />
        <Text style={styles.statCardTitle}>{title}</Text>
      </View>
      <Text style={[styles.statCardValue, { color }]}>{value}</Text>
      {subtitle && <Text style={styles.statCardSubtitle}>{subtitle}</Text>}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Overview Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.cardGrid}>
            <StatCard
              title="Total Tasks"
              value={stats.total}
              icon="list-outline"
              color="#2196F3"
            />
            <StatCard
              title="Completed"
              value={stats.completed}
              icon="checkmark-circle-outline"
              color="#4CAF50"
            />
            <StatCard
              title="Pending"
              value={stats.pending}
              icon="time-outline"
              color="#FF9800"
            />
            <StatCard
              title="Completion Rate"
              value={`${completionRate.toFixed(1)}%`}
              icon="trending-up-outline"
              color="#9C27B0"
              subtitle={stats.total > 0 ? 'Great progress!' : 'Start adding tasks'}
            />
          </View>
        </View>

        {/* Completion Progress */}
        {stats.total > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Completion Progress</Text>
            <View style={styles.progressSection}>
              <View style={styles.progressInfo}>
                <Text style={styles.progressText}>
                  {stats.completed} of {stats.total} tasks completed
                </Text>
                <Text style={styles.progressPercentage}>
                  {completionRate.toFixed(1)}%
                </Text>
              </View>
              <View style={styles.progressContainer}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${completionRate}%` },
                  ]}
                />
              </View>
            </View>
          </View>
        )}

        {/* Priority Breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Priority Breakdown</Text>
          <View style={styles.prioritySection}>
            <Text style={styles.prioritySubtitle}>Pending tasks by priority</Text>
            {Object.entries(stats.priorityStats).map(([priority, count]) => (
              <PriorityBar
                key={priority}
                priority={priority as Priority}
                count={count}
              />
            ))}
          </View>
        </View>

        {/* Insights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Insights</Text>
          <View style={styles.insightCard}>
            <Ionicons name="bulb-outline" size={20} color="#FF9800" />
            <View style={styles.insightContent}>
              {stats.total === 0 ? (
                <Text style={styles.insightText}>
                  Start by adding your first task to begin tracking your productivity!
                </Text>
              ) : stats.pending === 0 ? (
                <Text style={styles.insightText}>
                  🎉 Congratulations! You've completed all your tasks!
                </Text>
              ) : stats.priorityStats[Priority.HIGH] > 0 ? (
                <Text style={styles.insightText}>
                  You have {stats.priorityStats[Priority.HIGH]} high-priority task
                  {stats.priorityStats[Priority.HIGH] > 1 ? 's' : ''} pending. Consider tackling
                  {stats.priorityStats[Priority.HIGH] > 1 ? ' them' : ' it'} first!
                </Text>
              ) : completionRate > 75 ? (
                <Text style={styles.insightText}>
                  Excellent work! You're making great progress with {completionRate.toFixed(1)}% completion rate.
                </Text>
              ) : (
                <Text style={styles.insightText}>
                  Keep going! Break down larger tasks into smaller ones to maintain momentum.
                </Text>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  cardGrid: {
    gap: 12,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    marginBottom: 12,
  },
  statCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statCardTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 8,
    fontWeight: '500',
  },
  statCardValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statCardSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
  },
  progressSection: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressText: {
    fontSize: 14,
    color: '#6b7280',
  },
  progressPercentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  progressContainer: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  prioritySection: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  prioritySubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
  },
  priorityItem: {
    marginBottom: 16,
  },
  priorityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  priorityLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  priorityLabel: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  priorityCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: '#f3f4f6',
    borderRadius: 3,
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  insightCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  insightContent: {
    flex: 1,
    marginLeft: 12,
  },
  insightText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
});

export default StatsScreen;