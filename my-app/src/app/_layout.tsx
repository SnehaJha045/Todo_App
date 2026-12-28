
import React from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as Notifications from 'expo-notifications';

import { AuthProvider } from '../context/AuthContext';
import { CalendarDateProvider } from '../context/CalendarDateContext';
import { NotificationProvider } from '../context/NotificationContext';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <AuthProvider>
                <CalendarDateProvider>
                    <NotificationProvider>
                      <Stack screenOptions={{ headerShown: false }}>
                        <Stack.Screen name="(auth)" />
                        <Stack.Screen name="(tabs)" />

                        <Stack.Screen
                            name="addTask"
                            options={{
                                presentation: 'transparentModal',
                                animation: 'fade',
                                headerShown: false,
                                contentStyle: { backgroundColor: 'transparent' },
                            }}
                        />
                      </Stack>
                    </NotificationProvider>
                </CalendarDateProvider>
            </AuthProvider>
        </GestureHandlerRootView>
    );
}
