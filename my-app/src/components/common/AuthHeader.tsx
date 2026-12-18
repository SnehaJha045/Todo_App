
import React from 'react';

import {
    View,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

type Props = {
    onBack: () => void;
};

export default function AuthHeader({ onBack }: Props) {

    return (
        <View style={styles.header}>

            <TouchableOpacity
                onPress={onBack}
                style={styles.backButton}
            >
                <Ionicons
                    name="chevron-back"
                    size={25}
                    color="#304B78"
                />
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({

    header: {
        height: 125,
        justifyContent: 'flex-start',
        position: 'relative',
    },

    backButton: {
        marginTop: 12,
        width: 35,
        height: 35,
        justifyContent: 'center',
    },

});
