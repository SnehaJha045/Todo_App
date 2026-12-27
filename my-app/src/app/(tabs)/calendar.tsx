import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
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
    date?: { getEnglishDate?: () => Date };
    getEnglishDate?: () => Date;
  } | null;

  const date = candidate?.date?.getEnglishDate?.() ?? candidate?.getEnglishDate?.();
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
  const [pickerVisible, setPickerVisible] = useState(false);
  const [taskCardVisible, setTaskCardVisible] = useState(false);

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

  const selectedDateKey = getDateKey(selectedDate);
  const selectedTasks = useMemo(
    () => tasks.filter((task) => task.dueDate?.slice(0, 10) === selectedDateKey),
    [tasks, selectedDateKey]
  );

  const handlePickerChange = (value: unknown) => {
    setSelectedDate(toGregorianDate(value));
    setPickerVisible(false);
    setTaskCardVisible(false);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Calendar</Text>

        <TouchableOpacity
          style={styles.countBadge}
          onPress={() => setTaskCardVisible(true)}
          accessibilityRole="button"
          accessibilityLabel={`${selectedTasks.length} tasks on selected date`}
        >
          <Ionicons name="checkbox-outline" size={17} color={COLORS.primary} />
          <Text style={styles.countText}>{selectedTasks.length}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setPickerVisible(true)}
        accessibilityRole="button"
        accessibilityLabel="Open Nepali calendar"
      >
        <Ionicons name="calendar-outline" size={19} color={COLORS.primary} />
        <Text style={styles.dateButtonText}>{selectedDate.toLocaleDateString()}</Text>
        <Ionicons name="chevron-forward" size={18} color={COLORS.secondary} />
      </TouchableOpacity>

      {pickerVisible && (
        <NepaliCalendarPicker
          onChange={handlePickerChange}
          onCancel={() => setPickerVisible(false)}
        />
      )}

      <Modal
        visible={taskCardVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setTaskCardVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.taskCard}>
            <View style={styles.taskCardHeader}>
              <Text style={styles.taskHeading}>
                {selectedDate.toLocaleDateString()} · {selectedTasks.length}{' '}
                {selectedTasks.length === 1 ? 'task' : 'tasks'}
              </Text>
              <TouchableOpacity
                onPress={() => setTaskCardVisible(false)}
                accessibilityRole="button"
                accessibilityLabel="Close task card"
              >
                <Ionicons name="close" size={20} color={COLORS.secondary} />
              </TouchableOpacity>
            </View>

            {loading ? (
              <ActivityIndicator color={COLORS.primary} />
            ) : selectedTasks.length === 0 ? (
              <Text style={styles.emptyText}>No tasks for this date.</Text>
            ) : (
              <ScrollView style={styles.taskScroll}>
                {selectedTasks.map((task) => (
                  <View key={task._id} style={styles.taskRow}>
                    <Text style={styles.taskTitle}>{task.title}</Text>
                    {task.timeFrom && task.timeUntil ? (
                      <Text style={styles.taskTime}>
                        {formatTime(task.timeFrom)} – {formatTime(task.timeUntil)}
                      </Text>
                    ) : null}
                  </View>
                ))}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  title: {
    color: COLORS.heading,
    fontSize: 22,
    fontWeight: '700',
  },
  countBadge: {
    minWidth: 48,
    height: 36,
    paddingHorizontal: 10,
    borderRadius: 18,
    backgroundColor: COLORS.decorative,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  countText: {
    color: COLORS.heading,
    fontWeight: '700',
  },
  dateButton: {
    height: 48,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dateButtonText: {
    flex: 1,
    color: COLORS.heading,
  },
  modalBackdrop: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#00000055',
  },
  taskCard: {
    maxHeight: '70%',
    padding: 16,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 4,
  },
  taskCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 10,
  },
  taskHeading: {
    flex: 1,
    color: COLORS.heading,
    fontSize: 14,
    fontWeight: '700',
  },
  taskScroll: {
    flexGrow: 0,
  },
  emptyText: {
    paddingVertical: 12,
    color: COLORS.secondary,
  },
  taskRow: {
    minHeight: 50,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  taskTitle: {
    flex: 1,
    color: COLORS.heading,
    fontSize: 14,
  },
  taskTime: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },
});
