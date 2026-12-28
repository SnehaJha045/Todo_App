import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/theme/colors';

type Props = {
  plannedAhead: number;
  sameDay: number;
  afterDueDate: number;
  untracked: number;
};

const categories = [
  { key: 'plannedAhead', label: 'Planned ahead', color: COLORS.primary },
  { key: 'sameDay', label: 'Same day', color: '#93AFE0' },
  { key: 'afterDueDate', label: 'Added after due date', color: '#D98484' },
  { key: 'untracked', label: 'Missing creation date', color: COLORS.inputBorder },
] as const;

type CategoryKey = (typeof categories)[number]['key'];

export default function PlanningAheadChart({
  plannedAhead,
  sameDay,
  afterDueDate,
  untracked,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);
  const values: Record<CategoryKey, number> = {
    plannedAhead,
    sameDay,
    afterDueDate,
    untracked,
  };
  const total = Object.values(values).reduce((sum, count) => sum + count, 0);
  const selected = categories.find((category) => category.key === selectedCategory);

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Planning ahead</Text>
      <Text style={styles.caption}>When tasks were added compared with their due date</Text>

      {total === 0 ? (
        <Text style={styles.empty}>No dated tasks to compare this week.</Text>
      ) : (
        <>
          <View style={styles.stackedBar}>
            {categories.map((category) => {
              const count = values[category.key];
              if (count === 0) return null;
              const selectedWidth = `${(count / total) * 100}%` as `${number}%`;

              return (
                <Pressable
                  key={category.key}
                  accessibilityRole="button"
                  accessibilityLabel={`${category.label}: ${count} tasks`}
                  onPress={() => setSelectedCategory(category.key)}
                  style={[
                    styles.segment,
                    { width: selectedWidth, backgroundColor: category.color },
                    selectedCategory === category.key && styles.selectedSegment,
                  ]}
                />
              );
            })}
          </View>

          <View style={styles.legend}>
            {categories.map((category) => (
              <Pressable
                key={category.key}
                accessibilityRole="button"
                onPress={() => setSelectedCategory(category.key)}
                style={styles.legendItem}
              >
                <View style={[styles.swatch, { backgroundColor: category.color }]} />
                <Text style={styles.legendLabel}>{category.label}</Text>
                <Text style={styles.legendValue}>{values[category.key]}</Text>
              </Pressable>
            ))}
          </View>

          {selected ? (
            <Text style={styles.detail}>
              {selected.label}: {values[selected.key]} of {total} tasks
            </Text>
          ) : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 8,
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
  stackedBar: {
    height: 18,
    overflow: 'hidden',
    borderRadius: 9,
    backgroundColor: COLORS.background,
    flexDirection: 'row',
  },
  segment: {
    height: '100%',
  },
  selectedSegment: {
    borderWidth: 2,
    borderColor: COLORS.heading,
  },
  legend: {
    gap: 7,
  },
  legendItem: {
    minHeight: 26,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  swatch: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendLabel: {
    flex: 1,
    color: COLORS.secondary,
    fontSize: 12,
  },
  legendValue: {
    color: COLORS.heading,
    fontSize: 12,
    fontWeight: '700',
  },
  detail: {
    color: COLORS.heading,
    fontSize: 12,
    fontWeight: '600',
  },
  empty: {
    paddingVertical: 8,
    color: COLORS.secondary,
    fontSize: 12,
  },
});
