import React from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../src/styles/theme';

const PHONE = '+902123456789';
const EMAIL = 'destek@dilayotomotiv.com';
const ADDRESS = 'Organize Sanayi Bölgesi, 1. Cadde No:15, İstanbul';

export default function ContactScreen() {
  const handlePhonePress = () => {
    Linking.openURL(`tel:${PHONE}`).catch(() => {});
  };

  const handleEmailPress = () => {
    Linking.openURL(`mailto:${EMAIL}`).catch(() => {});
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>İletişim</Text>
        <Text style={styles.subtitle}>Sorularınız için bize ulaşın</Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="call-outline" size={32} color={colors.brand} />
        <View style={styles.info}>
          <Text style={styles.label}>Telefon</Text>
          <Text style={styles.value}>{PHONE}</Text>
        </View>
        <TouchableOpacity style={styles.actionButton} onPress={handlePhonePress}>
          <Text style={styles.actionText}>Ara</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Ionicons name="mail-outline" size={32} color={colors.brand} />
        <View style={styles.info}>
          <Text style={styles.label}>E-posta</Text>
          <Text style={styles.value}>{EMAIL}</Text>
        </View>
        <TouchableOpacity style={styles.actionButton} onPress={handleEmailPress}>
          <Text style={styles.actionText}>Mail Gönder</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.card, styles.addressCard]}>
        <Ionicons name="location-outline" size={32} color={colors.brand} />
        <View style={styles.info}>
          <Text style={styles.label}>Adres</Text>
          <Text style={styles.value}>{ADDRESS}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    gap: spacing.md,
  },
  header: {
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.heading2,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.muted,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    gap: spacing.lg,
    ...shadows.small,
  },
  addressCard: {
    alignItems: 'flex-start',
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  label: {
    ...typography.bodySmall,
    color: colors.muted,
  },
  value: {
    ...typography.body,
    color: colors.text,
  },
  actionButton: {
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.brand,
  },
  actionText: {
    ...typography.bodySmall,
    color: colors.brand,
    fontWeight: '600',
  },
});
