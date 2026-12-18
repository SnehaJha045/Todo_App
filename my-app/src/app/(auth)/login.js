
import React from 'react';

import {
    View,
    Text,
    ScrollView,
    StatusBar,
    TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import AuthHeader from '../../components/common/AuthHeader';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import SocialLogin from '../../components/common/SocialLogin';

import { authStyles as styles } from '../../styles/authStyles';

export default function LoginScreen() {

    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>

            <StatusBar barStyle="dark-content" />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >

                {/* Top Background */}
                <View style={styles.topBackground} />

                {/* Header */}
                <AuthHeader
                    onBack={() => router.back()}
                />

                {/* Heading */}
                <View style={styles.loginHeadingContainer}>

                    <Text style={styles.heading}>
                        Welcome Back!
                    </Text>

                    <Text style={styles.subHeading}>
                        Login to continue
                    </Text>

                </View>

                {/* Email Input */}
                <CustomInput
                    icon="mail"
                    placeholder="Email Address"
                    keyboardType="email-address"
                />

                {/* Password Input */}
                <CustomInput
                    icon="lock-closed"
                    placeholder="Password"
                    secureTextEntry
                    showPasswordToggle
                />

                {/* Forgot Password */}
                <TouchableOpacity
                    style={styles.forgotContainer}
                >
                    <Text style={styles.forgotText}>
                        Forgot Password?
                    </Text>
                </TouchableOpacity>

                {/* Login Button */}
                <CustomButton
                    title="Login"
                    onPress={() => console.log('Login')}
                    variant="login"
                />

                {/* Social Login */}
                <SocialLogin />

                {/* Register Navigation */}
                <View style={styles.signupContainer}>

                    <Text style={styles.signupQuestion}>
                        Don't have an account?
                    </Text>

                    <TouchableOpacity
                        onPress={() => router.push('/register')}
                    >
                        <Text style={styles.signupText}>
                            Sign Up
                        </Text>
                    </TouchableOpacity>

                </View>

            </ScrollView>

            {/* Bottom Background */}
            <View style={styles.bottomBackground} />

        </SafeAreaView>
    );
}
