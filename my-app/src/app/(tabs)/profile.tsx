import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../theme/colors';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    try {
      await logout();
      router.replace('/login');
    } catch (error) {
      Alert.alert(
        'Logout failed',
        error instanceof Error ? error.message : 'Please try again.'
      );
    } finally {
      setLoggingOut(false);
    }
  };

  const menuItems = [
    {
      label: 'My Tasks',
      icon: 'clipboard-outline' as const,
      onPress: () => {},
    },
    {
      label: 'Settings',
      icon: 'settings-outline' as const,
      onPress: () => {},
    },
    {
      label: 'About App',
      icon: 'information-circle-outline' as const,
      onPress: () => {},
    },
  ];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
        <View style={styles.profileContent}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={70} color={COLORS.icon} />
            </View>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Edit profile"
              style={styles.editButton}
              onPress={() => {}}
            >
              <Ionicons name="create-outline" size={17} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          <Text style={styles.name}>{user?.name ?? 'Your Profile'}</Text>
          <Text style={styles.email}>{user?.email ?? ''}</Text>
        </View>
      

      <View style={styles.menu}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            accessibilityRole="button"
            style={styles.menuItem}
            onPress={item.onPress}
            activeOpacity={0.75}
          >
            <Ionicons name={item.icon} size={20} color={COLORS.icon} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.secondary}
            />
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          accessibilityRole="button"
          style={styles.menuItem}
          onPress={handleLogout}
          disabled={loggingOut}
          activeOpacity={0.75}
        >
          {loggingOut ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : (
            <Ionicons
              name="log-out-outline"
              size={20}
              color={COLORS.primary}
            />
          )}

          <Text style={[styles.menuLabel, styles.logoutLabel]}>
            {loggingOut ? 'Logging out…' : 'Logout'}
          </Text>

          <Ionicons
            name="chevron-forward"
            size={18}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    paddingBottom: 32,
  },

  profileContent: {
    zIndex: 1,
    alignItems: 'center',
    paddingTop: 100,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  avatar: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: COLORS.white,
    borderRadius: 56,
    backgroundColor: COLORS.background,
  },
  editButton: {
    position: 'absolute',
    right: -2,
    bottom: 2,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
  },
  name: {
    color: COLORS.heading,
    fontSize: 20,
    fontWeight: '700',
  },
  email: {
    marginTop: 4,
    color: COLORS.secondary,
    fontSize: 13,
  },
  menu: {
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  menuItem: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 15,
    backgroundColor: COLORS.white,
  },
  menuLabel: {
    flex: 1,
    color: COLORS.inputText,
    fontSize: 15,
  },
  logoutLabel: {
    color: COLORS.primary,
  },
});