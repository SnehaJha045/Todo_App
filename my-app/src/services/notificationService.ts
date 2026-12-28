import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

import type { BackendTask } from './taskServices';

type TaskReminderIds = {
  before?: string;
  after?: string;
};

function reminderStorageKey(taskId: string) {
  return `task-reminders:${taskId}`;
}

function makeTaskDateTime(dueDate: string, time: string) {
  const [year, month, day] = dueDate.slice(0, 10).split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  if (!year || !month || !day || Number.isNaN(hour) || Number.isNaN(minute)) {
    return null;
  }

  const date = new Date(year, month - 1, day, hour, minute);
  return Number.isNaN(date.getTime()) ? null : date;
}

async function getStoredReminderIds(taskId: string): Promise<TaskReminderIds> {
  const stored = await AsyncStorage.getItem(reminderStorageKey(taskId));
  if (!stored) return {};

  try {
    return JSON.parse(stored) as TaskReminderIds;
  } catch {
    return {};
  }
}

async function saveReminderIds(taskId: string, ids: TaskReminderIds) {
  if (ids.before || ids.after) {
    await AsyncStorage.setItem(reminderStorageKey(taskId), JSON.stringify(ids));
  } else {
    await AsyncStorage.removeItem(reminderStorageKey(taskId));
  }
}

async function requestReminderPermission() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('task-reminders', {
      name: 'Task reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

export async function scheduleTaskReminders(task: BackendTask) {
  if (!task.dueDate || !task.timeFrom || !task.timeUntil) return;
  if (!(await requestReminderPermission())) return;

  await cancelTaskReminders(task._id);

  const start = makeTaskDateTime(task.dueDate, task.timeFrom);
  const end = makeTaskDateTime(task.dueDate, task.timeUntil);
  if (!start || !end) return;

  const beforeDate = new Date(start);
  beforeDate.setMinutes(beforeDate.getMinutes() - 30);

  const afterDate = new Date(end);
  afterDate.setMinutes(afterDate.getMinutes() + 30);

  const ids: TaskReminderIds = {};
  const now = new Date();

  if (beforeDate > now) {
    ids.before = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Task starts in 30 minutes',
        body: task.title,
        data: { taskId: task._id, reminder: 'before' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: beforeDate,
        ...(Platform.OS === 'android' ? { channelId: 'task-reminders' } : {}),
      },
    });
  }

  if (afterDate > now) {
    ids.after = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Task reminder',
        body: `Your task may still need attention: ${task.title}`,
        data: { taskId: task._id, reminder: 'after' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: afterDate,
        ...(Platform.OS === 'android' ? { channelId: 'task-reminders' } : {}),
      },
    });
  }

  await saveReminderIds(task._id, ids);
}

export async function cancelTaskReminders(taskId: string) {
  const ids = await getStoredReminderIds(taskId);
  await Promise.all(
    Object.values(ids)
      .filter((id): id is string => Boolean(id))
      .map((id) => Notifications.cancelScheduledNotificationAsync(id))
  );
  await AsyncStorage.removeItem(reminderStorageKey(taskId));
}
