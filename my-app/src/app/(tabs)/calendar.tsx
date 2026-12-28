import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import NepaliCalendarPicker from 'react-native-nepali-date-picker';

import { getAllTasks, type BackendTask } from '@/services/taskServices';
import { COLORS } from '@/theme/colors';

function getDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function toGregorianDate(value: unknown) {
  if (value instanceof Date) return value;

  const candidate = value as {
    timestamp?: Date;
    date?: { timestamp?: Date; getEnglishDate?: () => Date };
    getEnglishDate?: () => Date;
  } | null;

  const date = candidate?.date?.getEnglishDate?.()
    ?? candidate?.date?.timestamp
    ?? candidate?.timestamp
    ?? candidate?.getEnglishDate?.();
  return date instanceof Date ? date : new Date();
}

function formatTime(value: string) {
  const [hourText, minute] = value.split(':');
  const hour = Number(hourText);
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? 'AM' : 'PM'}`;
}

export default function CalendarScreen() {
  const [tasks, setTasks] = useState<BackendTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showSelectedTasks, setShowSelectedTasks] = useState(false);
  const [calendarKey, setCalendarKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      setCalendarKey((key) => key + 1);
      setSelectedDate(new Date());
      setShowSelectedTasks(false);
      setLoading(true);

      getAllTasks()
        .then((loadedTasks) => {
          if (!cancelled) setTasks(loadedTasks);
        })
        .catch((error: any) => {
          if (!cancelled) {
            Alert.alert(
              'Could not load tasks',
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

  const taskCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    tasks.forEach((task) => {
      if (!task.dueDate) return;
      const key = task.dueDate.slice(0, 10);
      counts[key] = (counts[key] ?? 0) + 1;
    });
    return counts;
  }, [tasks]);

  const selectedDateKey = getDateKey(selectedDate);
  const selectedTasks = useMemo(
    () => tasks.filter((task) => task.dueDate?.slice(0, 10) === selectedDateKey),
    [tasks, selectedDateKey]
  );

  const handleDateSelect = (value: unknown) => {
    setSelectedDate(toGregorianDate(value));
    setShowSelectedTasks(true);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.calendarCard}>
        <NepaliCalendarPicker
          key={calendarKey}
          value={new Date()}
          dateType="B.S"
          taskCounts={taskCounts}
          onChange={handleDateSelect}
        />
      </View>

      <View style={styles.tasksPanel}>
        <Text style={styles.sectionTitle}>
          {showSelectedTasks
            ? `Tasks for ${selectedDate.toLocaleDateString()}`
            : 'Tap a date to view its tasks'}
        </Text>

        {!showSelectedTasks ? null : loading ? (
          <ActivityIndicator color={COLORS.primary} style={styles.loader} />
        ) : selectedTasks.length === 0 ? (
          <Text style={styles.emptyText}>No tasks for this date.</Text>
        ) : (
          <ScrollView style={styles.taskScroll} contentContainerStyle={styles.taskList}>
            {selectedTasks.map((task) => (
              <View key={task._id} style={styles.taskRow}>
                <View style={styles.taskTextGroup}>
                  <Text
                    style={[styles.taskTitle, task.isCompleted && styles.completedTaskTitle]}
                  >
                    {task.title}
                  </Text>
                  {task.timeFrom && task.timeUntil ? (
                    <Text style={styles.taskTime}>
                      {formatTime(task.timeFrom)} – {formatTime(task.timeUntil)}
                    </Text>
                  ) : null}
                </View>

                <View style={[styles.statusBadge, task.isCompleted ? styles.completedBadge : styles.pendingBadge]}>
                  <Text style={[styles.statusText, task.isCompleted ? styles.completedText : styles.pendingText]}>
                    {task.isCompleted ? 'Completed' : 'Pending'}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 2,
    paddingBottom: 8,
    backgroundColor: COLORS.background,
  },
  calendarCard: {
    alignItems: 'center',
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    shadowColor: COLORS.heading,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  tasksPanel: {
    flex: 1,
    minHeight: 0,
    marginTop: 8,
    padding: 10,
    borderRadius: 14,
    backgroundColor: COLORS.white,
  },
  sectionTitle: {
    marginBottom: 6,
    color: COLORS.heading,
    fontSize: 15,
    fontWeight: '700',
  },
  loader: {
    marginTop: 16,
  },
  emptyText: {
    paddingVertical: 10,
    color: COLORS.secondary,
    fontSize: 13,
  },
  taskScroll: {
    flex: 1,
  },
  taskList: {
    gap: 8,
    paddingBottom: 8,
  },
  taskRow: {
    minHeight: 56,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 11,
    backgroundColor: COLORS.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  taskTextGroup: {
    flex: 1,
    gap: 3,
  },
  taskTitle: {
    color: COLORS.heading,
    fontSize: 14,
    fontWeight: '600',
  },
  completedTaskTitle: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
  },
  taskTime: {
    color: COLORS.secondary,
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 12,
  },
  completedBadge: {
    backgroundColor: '#E4F4EA',
  },
  pendingBadge: {
    backgroundColor: COLORS.decorative,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  completedText: {
    color: '#398557',
  },
  pendingText: {
    color: COLORS.primary,
  },
});
