import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/theme/colors';

export type DayProgress = {
  day: string;
  dateKey: string;
  completed: number;
  total: number;
};

type Props = {
  days: DayProgress[];
};

export default function TasksDoneChart({ days }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedDay = days[selectedIndex];

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Tasks completed</Text>
      <Text style={styles.caption}>Completed tasks by day this week</Text>

      <View style={styles.chart}>
        {days.map((day, index) => {
          const selected = selectedIndex === index;

          return (
            <Pressable
              key={day.dateKey}
              accessibilityRole="button"
              accessibilityLabel={`${day.day}: ${day.completed} tasks completed out of ${day.total}`}
              onPress={() => setSelectedIndex(index)}
              style={styles.dayColumn}
            >
              <Text style={[styles.barValue, selected && styles.selectedText]}>
                {day.completed}/{day.total}
              </Text>
              <View style={[styles.barTrack, selected && styles.selectedTrack]}>
                <View style={styles.segmentStack}>
                  {Array.from({ length: day.total }, (_, taskIndex) => (
                    <View
                      key={`${day.dateKey}-task-${taskIndex}`}
                      style={[
                        styles.segment,
                        { backgroundColor: taskIndex < day.completed ? COLORS.primary : COLORS.decorative },
                      ]}
                    />
                  ))}
                </View>
              </View>
              <Text style={[styles.dayLabel, selected && styles.selectedText]}>
                {day.day}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {selectedDay ? (
        <Text style={styles.detail}>
          {selectedDay.day}: {selectedDay.completed} done of {selectedDay.total} planned
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 6,
    padding: 14,
    borderRadius: 14,
    backgroundColor: COLORS.white,
  },
  heading: {
    color: COLORS.heading,
    fontSize: 14,
    fontWeight: '700',
  },
  caption: {
    color: COLORS.secondary,
    fontSize: 11,
  },
  chart: {
    height: 146,
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
  },
  dayColumn: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barValue: {
    marginBottom: 4,
    color: COLORS.secondary,
    fontSize: 10,
  },
  barTrack: {
    width: 22,
    height: 108,
    justifyContent: 'flex-end',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 8,
    backgroundColor: COLORS.background,
  },
  selectedTrack: {
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  segmentStack: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    flexDirection: 'column-reverse',
    alignItems: 'center',
  },
  segment: {
    flex: 1,
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: COLORS.white,
  },
  dayLabel: {
    marginTop: 6,
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: '500',
  },
  selectedText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  detail: {
    marginTop: 2,
    color: COLORS.heading,
    fontSize: 12,
    fontWeight: '600',
  },
});
