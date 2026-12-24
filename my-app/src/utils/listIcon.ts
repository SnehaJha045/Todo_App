import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

const iconRules: { words: string[]; icon: IconName }[] = [
  {
    words: ['study', 'school', 'book', 'learn', 'class'],
    icon: 'book-outline',
  },
  {
    words: ['exercise', 'gym', 'workout', 'fitness', 'run'],
    icon: 'fitness-outline',
  },
  {
    words: ['work', 'job', 'office', 'meeting'],
    icon: 'briefcase-outline',
  },
  {
    words: ['home', 'house', 'chores'],
    icon: 'home-outline',
  },
  {
    words: ['personal', 'self', 'family'],
    icon: 'person-outline',
  },
];

export function getAutoListIcon(listName: string): IconName {
  const name = listName.toLowerCase();

  const match = iconRules.find((rule) =>
    rule.words.some((word) => name.includes(word))
  );

  return match?.icon ?? 'folder-outline';
}