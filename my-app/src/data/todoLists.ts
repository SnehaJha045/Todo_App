
import type { ComponentProps } from 'react';

import {
    Ionicons,
    MaterialCommunityIcons,
} from '@expo/vector-icons';

type IonIconName = ComponentProps<typeof Ionicons>['name'];

type MaterialIconName =
    ComponentProps<typeof MaterialCommunityIcons>['name'];

export type ListItem =
    | {
        id: string;
        name: string;
        count: string;
        icon: IonIconName;
        library: 'ion';
    }
    | {
        id: string;
        name: string;
        count: string;
        icon: MaterialIconName;
        library: 'material';
    };

export const lists: ListItem[] = [
    {
        id: '1',
        name: 'Home',
        count: '2 tasks',
        icon: 'home',
        library: 'ion',
    },
    {
        id: '2',
        name: 'Personal',
        count: '2 tasks',
        icon: 'person',
        library: 'ion',
    },
];
