import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../../theme/colors';

type Props = {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
};

export default function StatsCard({
  totalTasks,
  completedTasks,
  pendingTasks,
}: Props) {
  return (
    <View style={styles.statsCard}>
      <View style={styles.statItem}>
        <View style={styles.statIcon}>
          <Ionicons
            name="checkmark-circle"
            size={22}
            color={COLORS.primary}
          />
        </View>
        <Text style={styles.statNumber}>{totalTasks}</Text>
        <Text style={styles.statLabel}>Total Tasks</Text>
      </View>

      <View style={styles.statItem}>
        <View style={styles.statIcon}>
          <Ionicons
            name="checkmark-circle"
            size={22}
            color={COLORS.primary}
          />
        </View>
        <Text style={styles.statNumber}>{completedTasks}</Text>
        <Text style={styles.statLabel}>Completed</Text>
      </View>

      <View style={styles.statItem}>
        <View style={styles.statIcon}>
          <Ionicons
            name="hourglass-outline"
            size={22}
            color={COLORS.primary}
          />
        </View>
        <Text style={styles.statNumber}>{pendingTasks}</Text>
        <Text style={styles.statLabel}>Pending</Text>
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