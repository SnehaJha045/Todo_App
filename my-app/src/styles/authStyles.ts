
import { StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export const authStyles = StyleSheet.create({

    // Common Screen
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 25,
        paddingBottom: 25,
    },

    topBackground: {
        position: 'absolute',
        top: -150,
        left: -100,
        width: 400,
        height: 350,
        backgroundColor: COLORS.decorative,
        borderRadius: 180,
    },

    bottomBackground: {
        position: 'absolute',
        bottom: -90,
        right: -100,
        width: 300,
        height: 180,
        borderRadius: 150,
        backgroundColor: COLORS.decorative,
        zIndex: -1,
    },

    // Register and Login Heading
    headingContainer: {
        alignItems: 'flex-start',
        marginBottom: 25,
    },

    loginHeadingContainer: {
        alignItems: 'flex-start',
        marginBottom: 30,
    },

    heading: {
        fontSize: 30,
        fontWeight: 'bold',
        color: COLORS.heading,
    },

    subHeading: {
        fontSize: 17,
        color: COLORS.secondary,
        marginTop: 5,
    },

    // Register Login Link
    loginContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 25,
    },

    loginQuestion: {
        fontSize: 14,
        color: COLORS.secondary,
        marginRight: 5,
    },

    loginText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.primary,
    },

    // Login Forgot Password
    forgotContainer: {
        width: '100%',
        alignItems: 'flex-end',
        marginTop: -3,
        marginBottom: 25,
    },

    forgotText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.primary,
    },

    // Login Register Link
    signupContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 25,
        width: '100%',
    },

    signupQuestion: {
        fontSize: 14,
        color: COLORS.secondary,
        marginRight: 5,
    },

    signupText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.primary,
    },

});
