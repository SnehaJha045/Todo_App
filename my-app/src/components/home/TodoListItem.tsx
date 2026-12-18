
import React from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import {
    Ionicons,
    MaterialCommunityIcons,
} from '@expo/vector-icons';

import { COLORS } from '../../theme/colors';
import type { ListItem } from '../../data/todoLists';

type Props = {
    item: ListItem;
    selected: boolean;
    onPress: () => void;
};

export default function TodoListItem({
    item,
    selected,
    onPress,
}: Props) {

    // DISPLAY LIST ICON
    const renderListIcon = () => {

        if (item.library === 'material') {
            return (
                <MaterialCommunityIcons
                    name={item.icon}
                    size={22}
                    color={COLORS.primary}
                />
            );
        }

        return (
            <Ionicons
                name={item.icon}
                size={22}
                color={COLORS.primary}
            />
        );
    };

    return (
        <TouchableOpacity
            style={[
                styles.listItem,
                selected && styles.selectedList,
            ]}
            onPress={onPress}
            activeOpacity={0.7}
        >

            {/* LEFT SIDE */}
            <View style={styles.listLeft}>

                <View style={styles.listIcon}>
                    {renderListIcon()}
                </View>

                <Text style={styles.listName}>
                    {item.name}
                </Text>

            </View>

            {/* RIGHT SIDE */}
            <View style={styles.listRight}>

                <Text style={styles.taskCount}>
                    {item.count}
                </Text>

                <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={COLORS.heading}
                />

            </View>

        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({

    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.white,
        borderRadius: 16,
        paddingHorizontal: 14,
        paddingVertical: 15,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },

    selectedList: {
        backgroundColor: COLORS.decorative,
        borderColor: COLORS.decorative,
    },

    listLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    listIcon: {
        width: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },

    listName: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.heading,
    },

    listRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    taskCount: {
        fontSize: 12,
        color: COLORS.secondary,
    },

});
