
import React, { useState } from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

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
    onDelete: () => void;
};

export default function TodoListItem({
    item,
    selected,
    onPress,
    onDelete,
}: Props) {
    const [deleteVisible, setDeleteVisible] = useState(false);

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

    const renderDeleteAction = () => (
        <TouchableOpacity
            style={styles.swipeDelete}
            onPress={onDelete}
            accessibilityRole="button"
            accessibilityLabel={`Delete ${item.name} list`}
        >
            <Ionicons name="trash-outline" size={20} color={COLORS.white} />
            <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
    );

    return (
      <Swipeable
        renderRightActions={renderDeleteAction}
        overshootRight={false}
        rightThreshold={40}
      >
        <TouchableOpacity
            style={[
                styles.listItem,
                selected && styles.selectedList,
            ]}
            onPress={() => {
                if (deleteVisible) {
                    setDeleteVisible(false);
                    return;
                }

                onPress();
            }}
            onLongPress={() => setDeleteVisible(true)}
            delayLongPress={500}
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

                {deleteVisible ? (
                    <TouchableOpacity
                        onPress={onDelete}
                        accessibilityRole="button"
                        accessibilityLabel={`Delete ${item.name} list`}
                    >
                        <Ionicons name="trash-outline" size={20} color="#D64545" />
                    </TouchableOpacity>
                ) : (
                    <Ionicons
                        name="chevron-forward"
                        size={20}
                        color={COLORS.heading}
                    />
                )}

            </View>

        </TouchableOpacity>
      </Swipeable>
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
    swipeDelete: {
        width: 82,
        marginLeft: 8,
        borderRadius: 16,
        backgroundColor: '#D64545',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
    },
    deleteText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '600',
    },

});
