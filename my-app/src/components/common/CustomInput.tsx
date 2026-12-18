
import React, { useState } from 'react';

import {
    View,
    TextInput,
    StyleSheet,
    TextInputProps,
    TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

interface Props extends TextInputProps {
    icon: keyof typeof Ionicons.glyphMap;
    showPasswordToggle?: boolean;
}

export default function CustomInput({
    icon,
    showPasswordToggle = false,
    secureTextEntry,
    ...textInputProps
}: Props) {

    const [passwordVisible, setPasswordVisible] = useState(false);

    const isPasswordHidden =
        showPasswordToggle && secureTextEntry && !passwordVisible;

    return (
        <View style={styles.container}>
            <Ionicons
                name={icon}
                size={20}
                color="#647A9E"
            />

            <TextInput
                style={styles.input}
                placeholderTextColor="#647A9E"
                secureTextEntry={showPasswordToggle ? isPasswordHidden : secureTextEntry}
                {...textInputProps}
            />

            {showPasswordToggle && (
                <TouchableOpacity
                    onPress={() => setPasswordVisible(!passwordVisible)}
                >
                    <Ionicons
                        name={passwordVisible ? 'eye-off' : 'eye'}
                        size={20}
                        color="#647A9E"
                    />
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D5E3F5',
        borderRadius: 12,
        paddingHorizontal: 15,
        marginBottom: 15,
        height: 55,
    },

    input: {
        flex: 1,
        marginLeft: 12,
        color: '#304B78',
        fontSize: 15,
    },
});
