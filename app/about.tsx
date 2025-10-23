import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography } from '../src/styles/theme';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Dilay Otomotiv</Text>
      <View style={styles.card}>
        <Text style={styles.text}>
          1998 yılından bu yana İstanbul ve çevresinde otomotiv yedek parça ve servis hizmetleri sunuyoruz.
          Binlerce ürün çeşidi ve uzman servis ekibimizle müşterilerimize güvenilir çözümler sağlıyoruz.
        </Text>
        <Text style={styles.text}>
          Mobil uygulamamızı kullanarak ürünleri keşfedebilir, kampanyalarımızı takip edebilir ve 7/24 çekici hizmetimize ulaşabilirsiniz.
        </Text>
      </View>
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
    borderRadius: 16,
    padding: spacing.xl,
    gap: spacing.md,
  },
  text: {
    ...typography.body,
    color: colors.textLight,
  },
});
