import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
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
  const [aboutVisible, setAboutVisible] = useState(false);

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
      label: 'Settings',
      icon: 'settings-outline' as const,
      onPress: () => {},
    },
    {
      label: 'About App',
      icon: 'information-circle-outline' as const,
      onPress: () => setAboutVisible(true),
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

      <Modal
        visible={aboutVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAboutVisible(false)}
      >
        <Pressable
          style={styles.aboutOverlay}
          onPress={() => setAboutVisible(false)}
          accessibilityRole="button"
          accessibilityLabel="Close About App"
        >
          <View pointerEvents="none" style={styles.aboutCard}>
            <View style={styles.aboutHeader}>
              <Text style={styles.aboutTitle}>About App</Text>
            </View>

            <View style={styles.aboutPoints}>
              <Text style={styles.aboutPoint}>• Organize tasks in custom lists with due dates and time ranges.</Text>
              <Text style={styles.aboutPoint}>• The Home screen is focused on pending tasks, while completed tasks remain available in the calendar by date.</Text>
              <Text style={styles.aboutPoint}>• Review weekly task completion and consistency across past, current, and upcoming weeks.</Text>
              <Text style={styles.aboutPoint}>• Create a task for a selected calendar date directly from the add button.</Text>
            </View>
          </View>
        </Pressable>
      </Modal>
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
  aboutOverlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: `${COLORS.black}66`,
  },
  aboutCard: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: COLORS.white,
  },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  aboutTitle: {
    color: COLORS.heading,
    fontSize: 18,
    fontWeight: '700',
  },
  aboutPoints: {
    gap: 12,
  },
  aboutPoint: {
    color: COLORS.secondary,
    fontSize: 14,
    lineHeight: 21,
  },
});
