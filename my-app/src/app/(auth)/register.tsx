
import React, { useState } from 'react';

import {
    View,
    Text,
    ScrollView,
    StatusBar,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import AuthHeader from '../../components/common/AuthHeader';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import SocialLogin from '../../components/common/SocialLogin';

import { authStyles as styles } from '../../styles/authStyles';

export default function RegisterScreen() {

    const router = useRouter();

    // Form states
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Loading state
    const [loading, setLoading] = useState(false);

    // Registration function
    const handleRegister = async () => {

        // Prevent multiple submissions
        if (loading) return;

        // Check empty fields
        if (
            !name.trim() ||
            !phone.trim() ||
            !email.trim() ||
            !password ||
            !confirmPassword
        ) {
            Alert.alert('Error', 'Please fill all fields.');
            return;
        }

        // Phone number validation
        const phoneRegex = /^(98|97)\d{8}$/;

        if (!phoneRegex.test(phone.trim())) {
            Alert.alert(
                'Invalid Phone Number',
            );
            return;
        }

        // Email validation
        const emailRegex = /^[a-z0-9._%+-]+@gmail\.com$/;

        if (!emailRegex.test(email)) {
            Alert.alert(
              'Invalid Email',
              'Please enter a valid lowercase Gmail address (example@gmail.com).'
           );
            return;
        }

        // Password matching validation
        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match.');
            return;
        }

        // Password length validation
        if (password.length < 8) {
            Alert.alert(
                'Error',
                'Password must contain at least 8 characters.'
            );
            return;
        }

        try {

            setLoading(true);

            // API request
            const response = await fetch(
                `${process.env.EXPO_PUBLIC_API_URL}/api/users/register`,
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json',
                    },

                    body: JSON.stringify({
                        name: name.trim(),
                        phone: phone.trim(),
                        email: email.trim().toLowerCase(),
                        password: password,
                    }),
                }
            );

            // Get backend response
            const data = await response.json();

            // Handle backend errors
            if (!response.ok) {
                throw new Error(
                    data.message || 'Registration failed.'
                );
            }

            // Registration successful
            Alert.alert(
                'Success',
                data.message || 'Account created successfully!',
                [
                    {
                        text: 'OK',
                        onPress: () => router.replace('/login'),
                    },
                ]
            );

        } catch (error) {

            Alert.alert(
                'Registration Failed',
                error instanceof Error
                    ? error.message
                    : 'Something went wrong.'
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
                <View style={styles.headingContainer}>

                    <Text style={styles.heading}>
                        Create Account
                    </Text>

                    <Text style={styles.subHeading}>
                        Let's get you started!
                    </Text>

                </View>

                {/* Full Name */}
                <CustomInput
                    icon="person"
                    placeholder="Full Name"
                    autoCapitalize="words"
                    value={name}
                    onChangeText={setName}
                />

                {/* Phone Number */}
                <CustomInput
                    icon="phone-portrait"
                    placeholder="Phone Number"
                    keyboardType="number-pad"
                    maxLength={10}
                    value={phone}
                    onChangeText={(text) =>
                        setPhone(text.replace(/\D/g, ''))
                    }
                />

                {/* Email */}
                <CustomInput
                    icon="mail"
                    placeholder="Email Address"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />

                {/* Password */}
                <CustomInput
                    icon="lock-closed"
                    placeholder="Password"
                    secureTextEntry
                    showPasswordToggle
                    value={password}
                    onChangeText={setPassword}
                />

                {/* Confirm Password */}
                <CustomInput
                    icon="lock-closed"
                    placeholder="Confirm Password"
                    secureTextEntry
                    showPasswordToggle
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                />

                {/* Sign Up Button */}
                <CustomButton
                    title={loading ? 'Creating Account...' : 'Sign Up'}
                    onPress={handleRegister}
                />

                {loading && (
                    <ActivityIndicator
                        size="small"
                        color="#527FCB"
                    />
                )}

                {/* Social Login */}
                <SocialLogin />

                {/* Login Navigation */}
                <View style={styles.loginContainer}>

                    <Text style={styles.loginQuestion}>
                        Already have an account?
                    </Text>

                    <TouchableOpacity
                        onPress={() => router.push('/login')}
                        disabled={loading}
                    >
                        <Text style={styles.loginText}>
                            Login
                        </Text>
                    </TouchableOpacity>

                </View>

            </ScrollView>

            {/* Bottom Background */}
            <View style={styles.bottomBackground} />

        </SafeAreaView>
    );
}