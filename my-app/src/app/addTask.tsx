import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import DateTimePicker from '@expo/ui/community/datetime-picker';

import { getLists, type BackendList } from '@/services/listServices';
import { createTask } from '@/services/taskServices';
import { scheduleTaskReminders } from '@/services/notificationService';
import { getAutoListIcon } from '@/utils/listIcon';
import { COLORS } from '@/theme/colors';

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function formatHourLabel(hour: number) {
  const displayHour = hour % 12 || 12;
  return `${displayHour} ${hour < 12 ? 'AM' : 'PM'}`;
}

function formatSavedTime(value: string) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) return value;
  const hour = Number(match[1]);
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${match[2]} ${hour < 12 ? 'AM' : 'PM'}`;
}

export default function AddTaskScreen() {
  const { dueDate: requestedDueDate } = useLocalSearchParams<{ dueDate?: string }>();
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [timeFrom, setTimeFrom] = useState('');
  const [timeUntil, setTimeUntil] = useState('');

  const [lists, setLists] = useState<BackendList[]>([]);
  const [selectedListId, setSelectedListId] = useState('');
  const [loadingLists, setLoadingLists] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [timeField, setTimeField] = useState<'from' | 'until'>('from');
  const [draftFromHour, setDraftFromHour] = useState('09');
  const [draftUntilHour, setDraftUntilHour] = useState('14');

  useEffect(() => {
    if (!requestedDueDate || !/^\d{4}-\d{2}-\d{2}$/.test(requestedDueDate)) return;

    const date = new Date(`${requestedDueDate}T12:00:00`);
    if (formatDate(date) !== requestedDueDate) return;

    setDueDate(requestedDueDate);
    setSelectedDate(date);
  }, [requestedDueDate]);

  useEffect(() => {
    async function loadLists() {
      try {
        const userLists = await getLists();
        setLists(userLists);

        if (userLists.length > 0) {
          setSelectedListId(userLists[0]._id);
        }
      } catch (error: any) {
        Alert.alert(
          'Could not load lists',
          error?.response?.data?.message ?? 'Please try again.'
        );
      } finally {
        setLoadingLists(false);
      }
    }

    void loadLists();
  }, []);

  async function handleAddTask() {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      Alert.alert('Task title required', 'Enter a title for your task.');
      return;
    }

    try {
      setSaving(true);

      const savedTask = await createTask({
        title: trimmedTitle,
        listId: selectedListId || undefined,
        dueDate: dueDate || undefined,
        timeFrom: timeFrom.trim() || undefined,
        timeUntil: timeUntil.trim() || undefined,
      });

      try {
        await scheduleTaskReminders(savedTask);
      } catch (notificationError) {
        console.warn('Task saved, but its reminders could not be scheduled.', notificationError);
      }

      router.back();
    } catch (error: any) {
      Alert.alert(
        'Could not add task',
        error?.response?.data?.message ?? 'Please try again.'
      );
    } finally {
      setSaving(false);
    }
  }

  <TouchableOpacity
  style={[styles.addButton, saving && styles.disabledButton]}
  onPress={handleAddTask}
  disabled={saving || loadingLists}
>
  <Text style={styles.addButtonText}>
    {saving ? 'Adding...' : 'Add Task'}
  </Text>
</TouchableOpacity>

  function openDatePicker() {
    setSelectedDate(
      dueDate ? new Date(`${dueDate}T12:00:00`) : new Date()
    );
    setShowDatePicker(true);
  }

  function openTimePicker(field: 'from' | 'until') {
    const fromHour = Number(timeFrom.match(/^(\d{1,2})/)?.[1]);
    const untilHour = Number(timeUntil.match(/^(\d{1,2})/)?.[1]);
    setDraftFromHour(String(fromHour >= 0 && fromHour <= 23 ? fromHour : 9).padStart(2, '0'));
    setDraftUntilHour(String(untilHour >= 0 && untilHour <= 23 ? untilHour : 14).padStart(2, '0'));
    setTimeField(field);
    setShowTimePicker(true);
  }

  function selectHour(hour: number) {
    const value = String(hour).padStart(2, '0');
    if (timeField === 'from') setDraftFromHour(value);
    else setDraftUntilHour(value);
  }

  function setCustomHour(value: string, field: 'from' | 'until') {
    const digits = value.replace(/\D/g, '').slice(0, 2);
    if (field === 'from') setDraftFromHour(digits);
    else setDraftUntilHour(digits);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.heading}>Add New Task</Text>

          <TouchableOpacity
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <Ionicons name="close" size={24} color={COLORS.heading} />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.titleInputWrap}>
            <Ionicons name="create-outline" size={19} color={COLORS.primary} />
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Task title..."
              placeholderTextColor={COLORS.placeholder}
              style={styles.titleInput}
              returnKeyType="done"
            />
          </View>

          <Text style={styles.label}>Select List</Text>

          {loadingLists ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : lists.length === 0 ? (
            <Text style={styles.emptyText}>
              Create a list before adding a task.
            </Text>
          ) : (
            <View style={styles.listOptions}>
              {lists.map((list) => {
                const selected = selectedListId === list._id;

                return (
                  <TouchableOpacity
                    key={list._id}
                    style={[
                      styles.listOption,
                      selected && styles.selectedOption,
                    ]}
                    onPress={() => setSelectedListId(list._id)}
                  >
                    <Ionicons
                      name={getAutoListIcon(list.name)}
                      size={16}
                      color={selected ? COLORS.white : COLORS.heading}
                    />
                    <Text
                      style={[
                        styles.listOptionText,
                        selected && styles.selectedOptionText,
                      ]}
                    >
                      {list.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          <Text style={styles.label}>Due Date (Optional)</Text>

          <TouchableOpacity
            style={styles.dateInputWrap}
            onPress={openDatePicker}
            accessibilityRole="button"
            accessibilityLabel="Choose due date"
          >
            <Ionicons
              name="calendar-outline"
              size={18}
              color={COLORS.primary}
            />
            <Text
              style={[
                styles.dateText,
                !dueDate && styles.placeholderText,
              ]}
            >
              {dueDate || 'Pick a date'}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.secondary}
            />
          </TouchableOpacity>

          <Text style={styles.label}>Time (Optional)</Text>

          <View style={styles.timeRow}>
            <TouchableOpacity
              style={styles.timeButton}
              onPress={() => openTimePicker('from')}
              accessibilityRole="button"
              accessibilityLabel={`From time${timeFrom ? `, ${timeFrom}` : ''}`}
            >
              <Text style={[styles.timeText, !timeFrom && styles.placeholderText]}>
                {timeFrom ? formatSavedTime(timeFrom) : 'From'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.timeButton}
              onPress={() => openTimePicker('until')}
              accessibilityRole="button"
              accessibilityLabel={`Until time${timeUntil ? `, ${timeUntil}` : ''}`}
            >
              <Text style={[styles.timeText, !timeUntil && styles.placeholderText]}>
                {timeUntil ? formatSavedTime(timeUntil) : 'Until'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.addButton, saving && styles.disabledButton]}
            onPress={handleAddTask}
            disabled={saving || loadingLists}
          >
            <Text style={styles.addButtonText}>
              {saving ? 'Adding...' : 'Add Task'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <Modal
        visible={showDatePicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <View style={styles.dateModalOverlay}>
          <View style={styles.dateModalCard}>
            <Text style={styles.dateModalTitle}>Select a date</Text>

            <DateTimePicker
              value={selectedDate}
              mode="date"
              presentation="inline"
              accentColor={COLORS.primary}
              onValueChange={(_, date) => setSelectedDate(date)}
            />

            <View style={styles.dateModalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowDatePicker(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dateDoneButton}
                onPress={() => {
                  setDueDate(formatDate(selectedDate));
                  setShowDatePicker(false);
                }}
              >
                <Text style={styles.dateDoneText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={showTimePicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowTimePicker(false)}
      >
        <View style={styles.dateModalOverlay}>
          <View style={styles.dateModalCard}>
            <Text style={styles.dateModalTitle}>
              Select {timeField === 'from' ? 'start' : 'end'} time
            </Text>

            <View style={styles.timeRangeBar}>
              <TouchableOpacity
                style={[styles.timeRangeSide, timeField === 'from' && styles.activeTimeSide]}
                onPress={() => setTimeField('from')}
                accessibilityRole="button"
                accessibilityLabel="Choose start hour"
              >
                <Text style={styles.timeRangeText}>{draftFromHour ? formatHourLabel(Number(draftFromHour)) : '--'}</Text>
              </TouchableOpacity>
              <Text style={styles.timeRangeDash}>-</Text>
              <TouchableOpacity
                style={[styles.timeRangeSide, timeField === 'until' && styles.activeTimeSide]}
                onPress={() => setTimeField('until')}
                accessibilityRole="button"
                accessibilityLabel="Choose end hour"
              >
                <Text style={styles.timeRangeText}>{draftUntilHour ? formatHourLabel(Number(draftUntilHour)) : '--'}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.hourGrid}>
              {Array.from({ length: 24 }, (_, index) => {
                const hour = Math.floor(index / 4) + (index % 4) * 6;
                const value = String(hour).padStart(2, '0');
                const isSelected = value === draftFromHour || value === draftUntilHour;
                const from = Number(draftFromHour);
                const until = Number(draftUntilHour);
                const isInRange = from > 0 && until > 0 && hour > Math.min(from, until) && hour < Math.max(from, until);

                return (
                  <TouchableOpacity
                    key={hour}
                    style={[
                      styles.hourOption,
                      isInRange && styles.hourInRange,
                      isSelected && styles.hourSelected,
                    ]}
                    onPress={() => selectHour(hour)}
                    accessibilityRole="button"
                    accessibilityLabel={`${formatHourLabel(hour)}${isSelected ? ', selected' : ''}; ${timeField === 'from' ? 'start' : 'end'} hour active`}
                  >
                    <Text
                      style={[
                        styles.hourOptionText,
                        isInRange && styles.hourInRangeText,
                        isSelected && styles.hourSelectedText,
                      ]}
                    >
                      {formatHourLabel(hour)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.customHoursRow}>
              <TextInput
                value={draftFromHour}
                onChangeText={(value) => setCustomHour(value, 'from')}
                onFocus={() => setTimeField('from')}
                placeholder="Hour 0–23 (from)"
                placeholderTextColor={COLORS.placeholder}
                keyboardType="number-pad"
                maxLength={2}
                style={styles.customHourInput}
              />
              <TextInput
                value={draftUntilHour}
                onChangeText={(value) => setCustomHour(value, 'until')}
                onFocus={() => setTimeField('until')}
                placeholder="Hour 0–23 (until)"
                placeholderTextColor={COLORS.placeholder}
                keyboardType="number-pad"
                maxLength={2}
                style={styles.customHourInput}
              />
            </View>

            <TouchableOpacity
              style={styles.setTimeButton}
              onPress={() => {
                const from = Number(draftFromHour);
                const until = Number(draftUntilHour);
                if (draftFromHour === '' || draftUntilHour === '' || from < 0 || from > 23 || until < 0 || until > 23) {
                  Alert.alert('Invalid time', 'Choose hours from 12 AM through 11 PM.');
                  return;
                }
                setTimeFrom(`${String(from).padStart(2, '0')}:00`);
                setTimeUntil(`${String(until).padStart(2, '0')}:00`);
                setShowTimePicker(false);
              }}
            >
              <Text style={styles.setTimeText}>Set time</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: `${COLORS.black}55`,
  },
  card: {
    maxHeight: '90%',
    padding: 18,
    borderRadius: 20,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  heading: {
    color: COLORS.heading,
    fontSize: 19,
    fontWeight: '700',
  },
  titleInputWrap: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
  },
  titleInput: {
    flex: 1,
    color: COLORS.inputText,
  },
  label: {
    marginTop: 16,
    marginBottom: 8,
    color: COLORS.heading,
    fontSize: 13,
    fontWeight: '600',
  },
  listOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  listOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 18,
    backgroundColor: '#EEF3FB',
  },
  selectedOption: {
    backgroundColor: COLORS.primary,
  },
  listOptionText: {
    color: COLORS.heading,
    fontSize: 12,
  },
  selectedOptionText: {
    color: COLORS.white,
    fontWeight: '600',
  },
  emptyText: {
    color: COLORS.secondary,
    fontSize: 13,
  },
  dateInputWrap: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 12,
    borderRadius: 11,
    backgroundColor: '#EEF3FB',
  },
  dateText: {
    flex: 1,
    color: COLORS.inputText,
  },
  placeholderText: {
    color: COLORS.placeholder,
  },
  timeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  timeButton: {
    flex: 1,
    height: 44,
    paddingHorizontal: 12,
    borderRadius: 11,
    backgroundColor: '#EEF3FB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    color: COLORS.inputText,
  },
  timeRangeBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
    padding: 4,
    borderRadius: 22,
    backgroundColor: '#F0F3FA',
  },
  timeRangeSide: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: '#EAF0FF',
  },
  activeTimeSide: {
    backgroundColor: '#DCE7FF',
  },
  timeRangeText: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  timeRangeDash: {
    color: COLORS.secondary,
  },
  hourGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 6,
  },
  hourOption: {
    width: '23.5%',
    height: 37,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: '#F3F3F3',
  },
  hourInRange: {
    backgroundColor: '#EAF0FF',
  },
  hourSelected: {
    backgroundColor: COLORS.primary,
  },
  hourOptionText: {
    color: '#777',
    fontSize: 13,
  },
  hourInRangeText: {
    color: COLORS.primary,
  },
  hourSelectedText: {
    color: COLORS.white,
    fontWeight: '600',
  },
  customHoursRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  customHourInput: {
    flex: 1,
    minWidth: 0,
    height: 40,
    paddingHorizontal: 10,
    borderRadius: 9,
    backgroundColor: '#F3F3F3',
    color: COLORS.inputText,
    fontSize: 12,
  },
  setTimeButton: {
    alignItems: 'center',
    marginTop: 8,
    paddingVertical: 11,
    borderRadius: 22,
    backgroundColor: '#EEF3FF',
  },
  setTimeText: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  addButton: {
    alignItems: 'center',
    marginTop: 18,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
  },
  disabledButton: {
    opacity: 0.6,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  dateModalOverlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: `${COLORS.black}66`,
  },
  dateModalCard: {
    padding: 16,
    borderRadius: 18,
    backgroundColor: COLORS.white,
  },
  dateModalTitle: {
    marginBottom: 10,
    color: COLORS.heading,
    fontSize: 17,
    fontWeight: '700',
  },
  dateModalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 12,
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: '#EEF3FB',
  },
  cancelText: {
    color: COLORS.heading,
    fontWeight: '600',
  },
  dateDoneButton: {
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
  },
  dateDoneText: {
    color: COLORS.white,
    fontWeight: '600',
  },
});
