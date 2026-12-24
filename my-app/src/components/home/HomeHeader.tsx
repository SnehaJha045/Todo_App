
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

export default function HomeHeader() {
    const { user } = useAuth();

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
                onPress={() =>
                    Alert.alert(
                        'Notifications',
                        'No new notifications'
                    )
                }
            >
                <Ionicons
                    name="notifications-outline"
                    size={25}
                    color={COLORS.heading}
                />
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
