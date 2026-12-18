
import React from 'react';

import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../../theme/colors';

export default function StatsCard() {
    return (
        <View style={styles.statsCard}>

            {/* TOTAL TASKS */}
            <View style={styles.statItem}>

                <View style={styles.statIcon}>
                    <Ionicons
                        name="checkmark-circle"
                        size={22}
                        color={COLORS.primary}
                    />
                </View>

                <Text style={styles.statNumber}>5</Text>

                <Text style={styles.statLabel}>
                    Total Tasks
                </Text>

            </View>

            {/* COMPLETED TASKS */}
            <View style={styles.statItem}>

                <View style={styles.statIcon}>
                    <Ionicons
                        name="checkmark-circle"
                        size={22}
                        color={COLORS.primary}
                    />
                </View>

                <Text style={styles.statNumber}>2</Text>

                <Text style={styles.statLabel}>
                    Completed
                </Text>

            </View>

            {/* PENDING TASKS */}
            <View style={styles.statItem}>

                <View style={styles.statIcon}>
                    <Ionicons
                        name="hourglass-outline"
                        size={22}
                        color={COLORS.primary}
                    />
                </View>

                <Text style={styles.statNumber}>3</Text>

                <Text style={styles.statLabel}>
                    Pending
                </Text>

            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    statsCard: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: COLORS.decorative,
        borderRadius: 20,
        paddingVertical: 18,
        marginBottom: 28,
    },

    statItem: {
        alignItems: 'center',
        flex: 1,
    },

    statIcon: {
        marginBottom: 5,
    },

    statNumber: {
        fontSize: 19,
        fontWeight: 'bold',
        color: COLORS.heading,
        marginBottom: 3,
    },

    statLabel: {
        fontSize: 12,
        color: COLORS.secondary,
    },

});
