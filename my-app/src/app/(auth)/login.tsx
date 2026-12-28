
import React, { useState } from 'react';

import {
    View,
    Text,
    ScrollView,
    StatusBar,
    TouchableOpacity,
    Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import AuthHeader from '../../components/common/AuthHeader';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import SocialLogin from '../../components/common/SocialLogin';

import { authStyles as styles } from '../../styles/authStyles';
import home from '../(tabs)/home';
import { useAuth } from '@/context/AuthContext';

export default function LoginScreen() {

    const router = useRouter();

    // Form states
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { login } = useAuth();


     // Loading state
    const [loading, setLoading] = useState(false);


    // LOGIN FUNCTION
    const handleLogin = async () => {

        if (loading) return;

        // Check empty fields
        if (!email.trim() || !password) {
            Alert.alert('Error', 'Please enter email and password.');
            return;
        }

        // Email validation
        const emailRegex = /^[a-z0-9._%+-]+@gmail\.com$/;

        if (!emailRegex.test(email.trim())) {
            Alert.alert(
                'Invalid Email',
                'Please enter a valid lowercase Gmail address.'
            );
            return;
        }
     try {
    setLoading(true);
    await login(email.trim().toLowerCase(), password);
    router.replace('/(tabs)/home');
  } catch (error: any) {
    console.log('Error message:', error.message);
    console.log('Error response:', error.response);
    console.log('Error request:', error.request ? {
      readyState: error.request.readyState,
      status: error.request.status,
      responseURL: error.request.responseURL,
    } : undefined);
    Alert.alert(
      'Login Failed',
      error instanceof Error ? error.message : 'Something went wrong.'
    );
  } finally {
    setLoading(false);
  }
};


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
                    value={email}
                    onChangeText={setEmail}
                />

                {/* Password Input */}
                <CustomInput
                    icon="lock-closed"
                    placeholder="Password"
                    secureTextEntry
                    showPasswordToggle
                    value={password}
                    onChangeText={setPassword}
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
                    title={loading ? 'Logging in...' : 'Login'}
                    onPress={handleLogin}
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
