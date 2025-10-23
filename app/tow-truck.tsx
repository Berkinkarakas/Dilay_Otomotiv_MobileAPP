import React from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../src/styles/theme';

const EMERGENCY_PHONE = '+905551112233';

export default function TowTruckScreen() {
  const handleCall = () => {
    Linking.openURL(`tel:${EMERGENCY_PHONE}`).catch(() => {});
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <Ionicons name="car-outline" size={64} color="#ffffff" />
        <Text style={styles.heroTitle}>7/24 Çekici Hizmeti</Text>
        <Text style={styles.heroSubtitle}>
          Yol yardım ekibimiz tüm Marmara bölgesinde hizmet vermektedir. Acil durumlarda hemen arayın.
        </Text>
        <TouchableOpacity style={styles.callButton} onPress={handleCall}>
          <Ionicons name="call-outline" size={20} color={colors.brand} />
          <Text style={styles.callButtonText}>{EMERGENCY_PHONE}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Hizmet Kapsamı</Text>
        <View style={styles.card}>
          <Text style={styles.listItem}>• Arıza ve kaza sonrası çekici desteği</Text>
          <Text style={styles.listItem}>• Lastik değişimi ve akü takviyesi</Text>
          <Text style={styles.listItem}>• Yakıt bitmesi durumunda destek</Text>
          <Text style={styles.listItem}>• 30 dakikada yerinde müdahale</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Hizmet Saatleri</Text>
        <View style={styles.card}>
          <Text style={styles.listItem}>• Haftanın 7 günü, günün 24 saati</Text>
          <Text style={styles.listItem}>• Resmi tatillerde kesintisiz hizmet</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    backgroundColor: colors.brand,
    padding: spacing.xxl,
    paddingTop: spacing.xxxl,
    alignItems: 'center',
    gap: spacing.md,
  },
  heroTitle: {
    ...typography.heading2,
    color: '#ffffff',
    textAlign: 'center',
  },
  heroSubtitle: {
    ...typography.body,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#ffffff',
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    marginTop: spacing.sm,
  },
  callButtonText: {
    ...typography.heading3,
    color: colors.brand,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  listItem: {
    ...typography.body,
    color: colors.textLight,
  },
});
