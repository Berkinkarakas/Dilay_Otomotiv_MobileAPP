import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography } from '../src/styles/theme';

export default function HelpScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Yardım Merkezi</Text>
      <View style={styles.card}>
        <Text style={styles.text}>Sıkça sorulan sorular ve destek talepleri yakında uygulamada yayınlanacak.</Text>
        <Text style={styles.text}>Acil destek için destek@dilayotomotiv.com adresine e-posta gönderebilirsiniz.</Text>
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
