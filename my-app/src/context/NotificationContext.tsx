import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

const STORAGE_KEY = 'task-reminder-inbox';

export type ReminderNotice = {
  id: string;
  title: string;
  body: string;
  receivedAt: number;
};

type NotificationContextValue = {
  notices: ReminderNotice[];
  clearNotices: () => Promise<void>;
};

const NotificationContext = createContext<NotificationContextValue | null>(null);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notices, setNotices] = useState<ReminderNotice[]>([]);
  const [ready, setReady] = useState(false);

  const addNotice = useCallback((notice: ReminderNotice) => {
    setNotices((current) =>
      current.some((item) => item.id === notice.id)
        ? current
        : [notice, ...current].slice(0, 30)
    );
  }, []);

  useEffect(() => {
    let active = true;

    const initialize = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored && active) {
          const savedNotices = JSON.parse(stored) as ReminderNotice[];
          setNotices((current) => {
            const merged = [...current, ...savedNotices];
            return merged.filter(
              (notice, index) => merged.findIndex((item) => item.id === notice.id) === index
            ).slice(0, 30);
          });
        }
      } catch (error) {
        console.warn('Could not load reminder inbox.', error);
      } finally {
        if (active) setReady(true);
      }
    };

    void initialize();

    const receivedSubscription = Notifications.addNotificationReceivedListener((notification) => {
      if (!notification.request.content.data?.taskId) return;
      addNotice({
        id: notification.request.identifier,
        title: notification.request.content.title ?? 'Task reminder',
        body: notification.request.content.body ?? '',
        receivedAt: notification.date,
      });
    });

    const responseSubscription = Notifications.addNotificationResponseReceivedListener((response) => {
      const notification = response.notification;
      if (!notification.request.content.data?.taskId) return;
      addNotice({
        id: notification.request.identifier,
        title: notification.request.content.title ?? 'Task reminder',
        body: notification.request.content.body ?? '',
        receivedAt: notification.date,
      });
    });

    const loadPresentedNotices = async () => {
      try {
        const presented = await Notifications.getPresentedNotificationsAsync();
        presented.forEach((notification) => {
          if (!notification.request.content.data?.taskId) return;
          addNotice({
            id: notification.request.identifier,
            title: notification.request.content.title ?? 'Task reminder',
            body: notification.request.content.body ?? '',
            receivedAt: Date.now(),
          });
        });
      } catch (error) {
        console.warn('Could not refresh delivered reminders.', error);
      }
    };

    void Notifications.getLastNotificationResponseAsync().then((response) => {
      if (!response) return;
      const notification = response.notification;
      if (!notification.request.content.data?.taskId) return;
      addNotice({
        id: notification.request.identifier,
        title: notification.request.content.title ?? 'Task reminder',
        body: notification.request.content.body ?? '',
        receivedAt: notification.date,
      });
    });

    void loadPresentedNotices();
    const appStateSubscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void loadPresentedNotices();
    });

    return () => {
      active = false;
      receivedSubscription.remove();
      responseSubscription.remove();
      appStateSubscription.remove();
    };
  }, [addNotice]);

  useEffect(() => {
    if (ready) {
      void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notices));
    }
  }, [notices, ready]);

  const clearNotices = useCallback(async () => {
    setNotices([]);
    await AsyncStorage.removeItem(STORAGE_KEY);
    await Notifications.clearLastNotificationResponseAsync();
    await Notifications.dismissAllNotificationsAsync();
  }, []);

  return (
    <NotificationContext.Provider value={{ notices, clearNotices }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used inside NotificationProvider');
  }
  return context;
}
