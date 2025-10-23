import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../src/styles/theme';

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ayarlar</Text>
      <View style={styles.card}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Bildirimler</Text>
            <Text style={styles.settingDescription}>Kampanyalardan haberdar olun</Text>
          </View>
          <Switch value disabled />
        </View>
        <View style={styles.divider} />
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Karanlık Mod</Text>
            <Text style={styles.settingDescription}>Yakında kullanılabilir</Text>
          </View>
          <Switch value={false} disabled />
        </View>
      </View>
      <Text style={styles.infoText}>Gelişmiş ayarlar ve bildirim tercihleri yakında uygulamaya eklenecek.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  title: {
    ...typography.heading2,
    color: colors.text,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flex: 1,
    marginRight: spacing.lg,
    gap: spacing.xs,
  },
  settingTitle: {
    ...typography.heading4,
    color: colors.text,
  },
  settingDescription: {
    ...typography.bodySmall,
    color: colors.muted,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  infoText: {
    ...typography.body,
    color: colors.muted,
  },
});
