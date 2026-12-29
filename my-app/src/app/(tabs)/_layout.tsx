
import React from 'react';
import { router, Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import {
    TouchableOpacity,
    StyleSheet,
    View,
} from 'react-native';
import { useCalendarDate } from '@/context/CalendarDateContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const COLORS = {
    primary: '#527FCB',
    secondary: '#647A9E',
    white: '#FFFFFF',
    border: '#D5E3F5',
};

export default function TabLayout() {
    const { selectedCalendarDate } = useCalendarDate();
    const insets = useSafeAreaInsets();

    function openAddTask() {
        if (selectedCalendarDate) {
            router.push({
                pathname: '/addTask',
                params: { dueDate: selectedCalendarDate },
            });
            return;
        }

        router.push('/addTask');
    }

    return (
        <Tabs
            screenOptions={{
                headerShown: false,

                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.secondary,

                // The custom fixed height otherwise leaves Android's gesture /
                // navigation area outside the bar and can hide the bar content.
                tabBarStyle: [
                    styles.tabBar,
                    {
                        height: 65 + insets.bottom,
                        paddingBottom: 5 + insets.bottom,
                    },
                ],
                tabBarLabelStyle: styles.tabLabel,
            }}
        >

            {/* HOME */}
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons
                            name={focused ? 'home' : 'home-outline'}
                            size={size}
                            color={focused ? COLORS.primary : COLORS.secondary}
                        />
                    ),
                }}
            />

            {/* CALENDAR */}
            <Tabs.Screen
                name="calendar"
                options={{
                    title: 'Calendar',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons
                            name={focused ? 'calendar' : 'calendar-outline'}
                            size={size}
                            color={focused ? COLORS.primary : COLORS.secondary}
                        />
                    ),
                }}
            />

            {/* PLUS BUTTON */}
            <Tabs.Screen
                name="plus"
                options={{
                    title: '',
                    tabBarLabel: () => null,

                    tabBarButton: () => (
                        <TouchableOpacity
                            onPress={openAddTask}
                            activeOpacity={0.8}
                            style={styles.plusTab}
                        >
                            <View style={styles.addButton}>
                                <Ionicons
                                    name="add"
                                    size={34}
                                    color={COLORS.white}
                                />
                            </View>
                        </TouchableOpacity>
                    ),
                }}
            />

            {/* PROGRESS */}
            <Tabs.Screen
                name="progress"
                options={{
                    title: 'Progress',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons
                            name={focused ? 'stats-chart' : 'stats-chart-outline'}
                            size={size}
                            color={focused ? COLORS.primary : COLORS.secondary}
                        />
                    ),
                }}
            />

            {/* PROFILE */}
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons
                            name={focused ? 'person' : 'person-outline'}
                            size={size}
                            color={focused ? COLORS.primary : COLORS.secondary}
                        />
                    ),
                }}
            />

        </Tabs>
    );
}

const styles = StyleSheet.create({

    tabBar: {
        height: 65,
        backgroundColor: COLORS.white,
        borderTopColor: COLORS.border,
        borderTopWidth: 1,
        paddingTop: 7,
        paddingBottom: 5,
    },

    tabLabel: {
        fontSize: 11,
        fontWeight: '500',
    },

    plusTab: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    addButton: {
        width: 55,
        height: 55,
        borderRadius: 30,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -25,
        elevation: 5,
        shadowColor: COLORS.primary,
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.25,
        shadowRadius: 5,
    },

});
