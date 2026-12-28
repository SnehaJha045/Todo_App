import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import type { DayProgress } from './TasksDoneChart';
import { COLORS } from '@/theme/colors';

type Props = {
  days: DayProgress[];
};

const PLOT_TOP = 8;
const PLOT_HEIGHT = 128;
const AXIS_LEFT = 30;
const POINT_SIZE = 12;

export default function ConsistencyChart({ days }: Props) {
  const { width } = useWindowDimensions();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const chartWidth = Math.max(220, width - 72);
  const plotWidth = chartWidth - AXIS_LEFT - 8;
  const selectedDay = days[selectedIndex];

  const points = days.map((day, index) => {
    const percent = day.total > 0
      ? Math.round((day.completed / day.total) * 100)
      : 0;
    const x = AXIS_LEFT + (days.length > 1 ? (index / (days.length - 1)) * plotWidth : plotWidth / 2);
    const y = PLOT_TOP + ((100 - percent) / 100) * PLOT_HEIGHT;
    return { x, y, percent, day };
  });

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Plan consistency</Text>
      <Text style={styles.caption}>Completed tasks as a share of each day’s plan</Text>

      <View style={[styles.chart, { width: chartWidth, height: 178 }]}>
        {[100, 75, 50, 25, 0].map((tick) => {
          const y = PLOT_TOP + ((100 - tick) / 100) * PLOT_HEIGHT;
          return (
            <View key={tick} style={[styles.gridRow, { top: y }]}>
              <Text style={styles.axisLabel}>{tick}%</Text>
              <View style={[styles.gridLine, { left: AXIS_LEFT, width: plotWidth }]} />
            </View>
          );
        })}

        {points.slice(0, -1).map((point, index) => {
          const next = points[index + 1];
          if (!next) return null;
          const dx = next.x - point.x;
          const dy = next.y - point.y;
          const length = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dy, dx);

          return (
            <View
              key={`line-${point.day.dateKey}`}
              style={[
                styles.line,
                {
                  left: (point.x + next.x - length) / 2,
                  top: (point.y + next.y) / 2 - 1,
                  width: length,
                  transform: [{ rotate: `${angle}rad` }],
                },
              ]}
            />
          );
        })}

        {points.map((point, index) => (
          <Pressable
            key={point.day.dateKey}
            accessibilityRole="button"
            accessibilityLabel={`${point.day.day}: ${point.percent}% plan completed`}
            onPress={() => setSelectedIndex(index)}
            style={[
              styles.point,
              {
                left: point.x - POINT_SIZE / 2,
                top: point.y - POINT_SIZE / 2,
              },
              selectedIndex === index && styles.selectedPoint,
            ]}
          />
        ))}

        {points.map((point, index) => (
          <Text
            key={`label-${point.day.dateKey}`}
            style={[
              styles.dayLabel,
              {
                left: point.x - 18,
                top: PLOT_TOP + PLOT_HEIGHT + 12,
              },
              selectedIndex === index && styles.selectedText,
            ]}
          >
            {point.day.day}
          </Text>
        ))}
      </View>

      {selectedDay ? (
        <Text style={styles.detail}>
          {selectedDay.day}:{' '}
          {selectedDay.total > 0
            ? `${Math.round((selectedDay.completed / selectedDay.total) * 100)}% (${selectedDay.completed}/${selectedDay.total})`
            : 'no tasks planned'}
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
    position: 'relative',
    alignSelf: 'center',
    marginTop: 2,
  },
  gridRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
  },
  axisLabel: {
    position: 'absolute',
    left: 0,
    top: -7,
    width: 25,
    color: COLORS.secondary,
    fontSize: 9,
    textAlign: 'right',
  },
  gridLine: {
    position: 'absolute',
    top: 0,
    height: 1,
    backgroundColor: COLORS.inputBorder,
  },
  line: {
    position: 'absolute',
    height: 2,
    backgroundColor: COLORS.primary,
  },
  point: {
    position: 'absolute',
    width: POINT_SIZE,
    height: POINT_SIZE,
    borderWidth: 2,
    borderColor: COLORS.white,
    borderRadius: POINT_SIZE / 2,
    backgroundColor: COLORS.primary,
  },
  selectedPoint: {
    width: 16,
    height: 16,
    marginLeft: -2,
    marginTop: -2,
    borderRadius: 8,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  dayLabel: {
    position: 'absolute',
    width: 36,
    color: COLORS.secondary,
    fontSize: 10,
    textAlign: 'center',
  },
  selectedText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  detail: {
    color: COLORS.heading,
    fontSize: 12,
    fontWeight: '600',
  },
});
