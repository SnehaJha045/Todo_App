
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

export default function ListHeader() {
    return (
        <View style={styles.listHeader}>

            <Text style={styles.sectionTitle}>
                Your Lists
            </Text>

            <TouchableOpacity
                style={styles.newListButton}
                onPress={() =>
                    Alert.alert(
                        'New List',
                        'Create a new list'
                    )
                }
                activeOpacity={0.7}
            >

                <Ionicons
                    name="add"
                    size={18}
                    color={COLORS.heading}
                />

                <Text style={styles.newListText}>
                    New List
                </Text>

            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({

    listHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15,
    },

    sectionTitle: {
        fontSize: 21,
        fontWeight: 'bold',
        color: COLORS.heading,
    },

    newListButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.decorative,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
    },

    newListText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.heading,
    },

});
