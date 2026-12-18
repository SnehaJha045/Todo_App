
import React from 'react';

import {
    TouchableOpacity,
    Text,
    StyleSheet,
} from 'react-native';

import { COLORS } from '../../theme/colors';

type Props = {
    title: string;
    onPress: () => void;
    variant?: 'register' | 'login';
};

export default function CustomButton({
    title,
    onPress,
    variant = 'register',
}: Props) {

    return (
        <TouchableOpacity
            style={[
                styles.button,
                variant === 'login' && styles.loginButton,
            ]}
            onPress={onPress}
        >
            <Text style={styles.buttonText}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({

    button: {
        width: '100%',
        height: 55,
        backgroundColor: COLORS.primary,
        borderRadius: 17,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 3,
        elevation: 3,
    },

    loginButton: {
        height: 58,
        marginTop: 0,
    },

    buttonText: {
        color: COLORS.white,
        fontSize: 19,
        fontWeight: 'bold',
    },

});
