
import React from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';

export default function HomeHeader() {
    const { user } = useAuth();
    const { notices, clearNotices } = useNotifications();

    async function openReminders() {
        if (notices.length === 0) {
            Alert.alert('Reminders', 'No new reminders');
            return;
        }

        const message = notices
            .slice(0, 5)
            .map((notice) => `${notice.title}\n${notice.body}`)
            .join('\n\n');
        Alert.alert('Reminders', message, [
            { text: 'Close', onPress: () => void clearNotices() },
        ]);
    }

    return (
        <View style={styles.header}>

            <View>
                <Text style={styles.greeting}>
                     Hello, {user?.name ?? 'there'}! 👋
                </Text>

                <Text style={styles.subtitle}>
                    Good morning!
                </Text>
            </View>

            <TouchableOpacity
                style={styles.bellButton}
                onPress={() => void openReminders()}
                accessibilityRole="button"
                accessibilityLabel={notices.length ? `${notices.length} new reminders` : 'Reminders'}
            >
                <Ionicons
                    name={notices.length ? 'notifications' : 'notifications-outline'}
                    size={25}
                    color={COLORS.heading}
                />
                {notices.length > 0 ? (
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>
                            {notices.length > 9 ? '9+' : notices.length}
                        </Text>
                    </View>
                ) : null}
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },

    bellButton: {
        minWidth: 32,
        minHeight: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },

    badge: {
        position: 'absolute',
        top: -2,
        right: -5,
        minWidth: 17,
        height: 17,
        paddingHorizontal: 4,
        borderRadius: 9,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },

    badgeText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: '700',
    },

    greeting: {
        fontSize: 23,
        fontWeight: 'bold',
        color: COLORS.heading,
    },

    subtitle: {
        fontSize: 14,
        color: COLORS.secondary,
        marginTop: 4,
    },

});
