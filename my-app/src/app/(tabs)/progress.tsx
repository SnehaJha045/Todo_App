import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import TasksDoneChart from '@/components/charts/TasksDoneChart';
import type { DayProgress } from '@/components/charts/TasksDoneChart';
import ConsistencyChart from '@/components/charts/ConsistencyChart';
import { getAllTasks, type BackendTask } from '@/services/taskServices';
import { COLORS } from '@/theme/colors';

function getDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getStartOfWeek(date: Date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  start.setDate(start.getDate() - start.getDay());
  return start;
}

function formatWeekRange(start: Date) {
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  const startLabel = start.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  const endOptions: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
  };
  if (start.getFullYear() !== end.getFullYear()) endOptions.year = 'numeric';
  return `${startLabel} – ${end.toLocaleDateString('en-US', endOptions)}`;
}

export default function ProgressScreen() {
  const [tasks, setTasks] = useState<BackendTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [weekOffset, setWeekOffset] = useState(0);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      setLoading(true);

      getAllTasks()
        .then((loadedTasks) => {
          if (!cancelled) setTasks(loadedTasks);
        })
        .catch((error: any) => {
          if (!cancelled) {
            Alert.alert(
              'Could not load progress',
              error?.response?.data?.message ?? 'Please try again.'
            );
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });

      return () => {
        cancelled = true;
      };
    }, [])
  );

  const weekStart = useMemo(() => {
    const start = getStartOfWeek(new Date());
    start.setDate(start.getDate() + weekOffset * 7);
    return start;
  }, [weekOffset]);

  const progress = useMemo(() => {

    const days: DayProgress[] = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + index);
      const dateKey = getDateKey(date);
      const dayTasks = tasks.filter(
        (task) => task.dueDate?.slice(0, 10) === dateKey
      );

      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dateKey,
        total: dayTasks.length,
        completed: dayTasks.filter((task) => task.isCompleted).length,
      };
    });

    return { days };
  }, [tasks, weekStart]);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Progress</Text>
        <View style={styles.weekNavigator}>
          <TouchableOpacity
            style={styles.weekArrow}
            onPress={() => setWeekOffset((offset) => offset - 1)}
            accessibilityRole="button"
            accessibilityLabel="Previous week"
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.primary} />
          </TouchableOpacity>

          <View style={styles.weekLabelGroup}>
            <Text style={styles.weekLabel}>
              {weekOffset === 0 ? 'This week' : 'Selected week'}
            </Text>
            <Text style={styles.weekRange}>{formatWeekRange(weekStart)}</Text>
          </View>

          <TouchableOpacity
            style={styles.weekArrow}
            onPress={() => setWeekOffset((offset) => offset + 1)}
            accessibilityRole="button"
            accessibilityLabel="Next week"
          >
            <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator color={COLORS.primary} style={styles.loader} />
        ) : (
          <View style={styles.charts}>
            <TasksDoneChart
              days={progress.days}
            />
            <ConsistencyChart
              days={progress.days}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    gap: 8,
    padding: 16,
    paddingBottom: 24,
  },
  title: {
    color: COLORS.heading,
    fontSize: 24,
    fontWeight: '700',
  },
  weekNavigator: {
    minHeight: 48,
    marginBottom: 8,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  weekArrow: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekLabelGroup: {
    alignItems: 'center',
    gap: 2,
  },
  weekLabel: {
    color: COLORS.heading,
    fontSize: 13,
    fontWeight: '700',
  },
  weekRange: {
    color: COLORS.secondary,
    fontSize: 11,
  },
  charts: {
    gap: 12,
  },
  loader: {
    marginTop: 24,
  },
});
