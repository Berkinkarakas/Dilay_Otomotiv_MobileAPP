import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, borderRadius, shadows } from '../../src/styles/theme';
import { useAuth } from '../../src/contexts/AuthContext';

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Çıkış Yap',
      'Çıkış yapmak istediğinizden emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Çıkış Yap',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  const menuItems = [
    {
      id: 'orders',
      title: 'Siparişlerim',
      icon: 'bag-outline',
      onPress: () => router.push('/orders'),
      requireAuth: true,
    },
    {
      id: 'favorites',
      title: 'Favorilerim',
      icon: 'heart-outline',
      onPress: () => router.push('/favorites'),
      requireAuth: true,
    },
    {
      id: 'addresses',
      title: 'Adreslerim',
      icon: 'location-outline',
      onPress: () => router.push('/addresses'),
      requireAuth: true,
    },
    {
      id: 'settings',
      title: 'Hesap Ayarları',
      icon: 'settings-outline',
      onPress: () => router.push('/settings'),
      requireAuth: true,
    },
    {
      id: 'tow-truck',
      title: '7/24 Çekici Hizmeti',
      icon: 'car-outline',
      onPress: () => router.push('/tow-truck'),
      requireAuth: false,
    },
    {
      id: 'contact',
      title: 'İletişim',
      icon: 'call-outline',
      onPress: () => router.push('/contact'),
      requireAuth: false,
    },
    {
      id: 'help',
      title: 'Yardım Merkezi',
      icon: 'help-circle-outline',
      onPress: () => router.push('/help'),
      requireAuth: false,
    },
    {
      id: 'about',
      title: 'Hakkımızda',
      icon: 'information-circle-outline',
      onPress: () => router.push('/about'),
      requireAuth: false,
    },
  ];

  const renderMenuItem = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuItem}
      onPress={item.onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <Ionicons name={item.icon} size={24} color={colors.brand} />
        <Text style={styles.menuItemText}>{item.title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.muted} />
    </TouchableOpacity>
  );

  const renderUserInfo = () => {
    if (!isLoggedIn) {
      return (
        <View style={styles.authContainer}>
          <Ionicons name="person-circle-outline" size={80} color={colors.muted} />
          <Text style={styles.authTitle}>Hesabınıza Giriş Yapın</Text>
          <Text style={styles.authSubtitle}>
            Siparişlerinizi takip edin, favorilerinizi kaydedin
          </Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push('/auth/login')}
          >
            <Text style={styles.loginButtonText}>Giriş Yap</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => router.push('/auth/register')}
          >
            <Text style={styles.registerButtonText}>Hesap Oluştur</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.userContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.firstName?.charAt(0)?.toUpperCase() || 'U'}
          </Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>
            {user?.firstName} {user?.lastName}
          </Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => router.push('/profile/edit')}
        >
          <Ionicons name="create-outline" size={20} color={colors.brand} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profil</Text>
        </View>

        {/* User Info or Auth Buttons */}
        {renderUserInfo()}

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems
            .filter(item => !item.requireAuth || isLoggedIn)
            .map(renderMenuItem)}
        </View>

        {/* Logout Button */}
        {isLoggedIn && (
          <View style={styles.logoutContainer}>
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
              activeOpacity={0.7}
            >
              <Ionicons name="log-out-outline" size={24} color={colors.error} />
              <Text style={styles.logoutText}>Çıkış Yap</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>Dilay Otomotiv</Text>
          <Text style={styles.appVersion}>Versiyon 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
  },
  title: {
    ...typography.heading2,
    color: colors.text,
  },
  authContainer: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.surface,
    marginBottom: spacing.lg,
  },
  authTitle: {
    ...typography.heading3,
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  authSubtitle: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  loginButton: {
    backgroundColor: colors.brand,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
    width: '100%',
    alignItems: 'center',
  },
  loginButtonText: {
    ...typography.button,
    color: '#ffffff',
  },
  registerButton: {
    borderWidth: 1,
    borderColor: colors.brand,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    width: '100%',
    alignItems: 'center',
  },
  registerButtonText: {
    ...typography.button,
    color: colors.brand,
  },
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.surface,
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.brand,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    ...typography.heading3,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    ...typography.heading4,
    color: colors.text,
    marginBottom: 4,
  },
  userEmail: {
    ...typography.body,
    color: colors.muted,
  },
  editButton: {
    padding: spacing.sm,
  },
  menuContainer: {
    backgroundColor: colors.surface,
    marginBottom: spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.md,
  },
  logoutContainer: {
    backgroundColor: colors.surface,
    marginBottom: spacing.lg,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  logoutText: {
    ...typography.body,
    color: colors.error,
    marginLeft: spacing.md,
  },
  appInfo: {
    alignItems: 'center',
    padding: spacing.lg,
  },
  appName: {
    ...typography.body,
    color: colors.muted,
    fontWeight: '500',
  },
  appVersion: {
    ...typography.caption,
    color: colors.muted,
    marginTop: 4,
  },
});