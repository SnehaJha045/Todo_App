import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import NepaliCalendarPicker from 'react-native-nepali-date-picker';

import {
  deleteTask,
  getAllTasks,
  updateTaskCompletion,
  type BackendTask,
} from '@/services/taskServices';
import {
  cancelTaskReminders,
  scheduleTaskReminders,
} from '@/services/notificationService';
import { useCalendarDate } from '@/context/CalendarDateContext';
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
  const { setSelectedCalendarDate } = useCalendarDate();

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      const today = new Date();
      setCalendarKey((key) => key + 1);
      setSelectedDate(today);
      setSelectedCalendarDate(getDateKey(today));
      setShowSelectedTasks(true);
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
    }, [setSelectedCalendarDate])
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
    const date = toGregorianDate(value);
    setSelectedDate(date);
    setSelectedCalendarDate(getDateKey(date));
    setShowSelectedTasks(true);
  };

  const handleToggleTask = async (task: BackendTask) => {
    const nextCompleted = !task.isCompleted;
    setTasks((current) => current.map((item) =>
      item._id === task._id ? { ...item, isCompleted: nextCompleted } : item
    ));

    try {
      await updateTaskCompletion(task._id, nextCompleted);
    } catch (error: any) {
      setTasks((current) => current.map((item) =>
        item._id === task._id ? { ...item, isCompleted: task.isCompleted } : item
      ));
      Alert.alert(
        'Could not update task',
        error?.response?.data?.message ?? 'Please try again.'
      );
      return;
    }

    try {
      if (nextCompleted) await cancelTaskReminders(task._id);
      else await scheduleTaskReminders({ ...task, isCompleted: false });
    } catch (reminderError) {
      console.warn('Could not update the task reminder.', reminderError);
    }
  };

  const handleDeleteTask = (task: BackendTask) => {
    Alert.alert('Delete task?', `Delete “${task.title}”?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTask(task._id);
            setTasks((current) => current.filter((item) => item._id !== task._id));
          } catch (error: any) {
            Alert.alert(
              'Could not delete task',
              error?.response?.data?.message ?? 'Please try again.'
            );
            return;
          }

          try {
            await cancelTaskReminders(task._id);
          } catch (reminderError) {
            console.warn('Could not cancel reminders for the deleted task.', reminderError);
          }
        },
      },
    ]);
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
          <FlatList
            data={selectedTasks}
            keyExtractor={(task) => task._id}
            style={styles.taskScroll}
            contentContainerStyle={styles.taskList}
            renderItem={({ item: task }) => (
              <Swipeable
                containerStyle={styles.swipeContainer}
                friction={2}
                renderLeftActions={(_progress, _translation, swipeableMethods) => (
                  <View style={styles.actionReveal}>
                    <TouchableOpacity
                      style={styles.completeAction}
                      onPress={() => {
                        void handleToggleTask(task);
                        swipeableMethods.close();
                      }}
                      accessibilityRole="button"
                      accessibilityLabel={task.isCompleted ? 'Mark task incomplete' : 'Complete task'}
                    >
                      <Text style={styles.actionText}>
                        {task.isCompleted ? 'Undo' : 'Complete'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
                renderRightActions={() => (
                  <View style={styles.actionReveal}>
                    <TouchableOpacity
                      style={styles.deleteAction}
                      onPress={() => handleDeleteTask(task)}
                      accessibilityRole="button"
                      accessibilityLabel={`Delete ${task.title}`}
                    >
                      <Text style={styles.actionText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                )}
                overshootLeft={false}
                overshootRight={false}
                leftThreshold={32}
                rightThreshold={32}
              >
                <View style={styles.taskRow}>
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
              </Swipeable>
            )}
          />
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
  swipeContainer: {
    overflow: 'hidden',
    borderRadius: 11,
  },
  actionReveal: {
    width: 78,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  completeAction: {
    width: 78,
    minHeight: 56,
    borderRadius: 11,
    backgroundColor: '#66CC66',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteAction: {
    width: 78,
    minHeight: 56,
    borderRadius: 11,
    backgroundColor: '#D87878',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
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
