
import React from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';

export default function SocialLogin() {

    return (
        <>
            {/* Continue With */}
            <View style={styles.dividerContainer}>

                <View style={styles.divider} />

                <Text style={styles.dividerText}>
                    or continue with
                </Text>

                <View style={styles.divider} />

            </View>

            {/* Social Login Buttons */}
            <View style={styles.socialContainer}>

                <TouchableOpacity style={styles.socialButton}>
                    <FontAwesome
                        name="google"
                        size={23}
                        color="#4285F4"
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton}>
                    <Ionicons
                        name="logo-apple"
                        size={25}
                        color={COLORS.black}
                    />
                </TouchableOpacity>

            </View>
        </>
    );
}

const styles = StyleSheet.create({

    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 22,
        marginBottom: 15,
    },

    divider: {
        flex: 1,
        height: 1,
        backgroundColor: COLORS.inputBorder,
    },

    dividerText: {
        fontSize: 13,
        color: COLORS.secondary,
        marginHorizontal: 12,
    },

    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 18,
    },

    socialButton: {
        width: 65,
        height: 48,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
        borderRadius: 13,
        justifyContent: 'center',
        alignItems: 'center',
    },

});
