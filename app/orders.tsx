import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, borderRadius, shadows } from '../src/styles/theme';
import { orderService } from '../src/services/api';
import { useAuth } from '../src/contexts/AuthContext';

interface OrderItem {
  productName: string;
  quantity: number;
  price: number;
}

interface Order {
  _id: string;
  status: string;
  totalAmount: number;
  createdAt?: string;
  items?: OrderItem[];
}

export default function OrdersScreen() {
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoggedIn) {
      loadOrders();
    }
  }, [isLoggedIn]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await orderService.getOrders();
      setOrders(response?.orders ?? response ?? []);
    } catch (err) {
      console.error('Error loading orders:', err);
      setError('Siparişleriniz yüklenemedi. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (value: number) =>
    new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value);

  const formatDate = (value?: string) =>
    value ? new Date(value).toLocaleString('tr-TR') : '-';

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Ionicons name="log-in-outline" size={64} color={colors.muted} />
          <Text style={styles.centerTitle}>Siparişlerinizi görmek için giriş yapın</Text>
          <TouchableOpacity style={styles.loginButton} onPress={() => router.push('/auth/login?returnTo=/orders')}>
            <Text style={styles.loginButtonText}>Giriş Yap</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Siparişlerim</Text>
        <TouchableOpacity onPress={loadOrders}>
          <Ionicons name="refresh" size={24} color={colors.brand} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Ionicons name="alert-circle-outline" size={48} color={colors.error} />
          <Text style={styles.centerText}>{error}</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => item._id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.center}>
              <Ionicons name="bag-outline" size={64} color={colors.muted} />
              <Text style={styles.centerTitle}>Henüz siparişiniz yok</Text>
              <Text style={styles.centerText}>İlk siparişinizi oluşturmak için ürünleri keşfedin.</Text>
              <TouchableOpacity style={styles.shopButton} onPress={() => router.push('/(tabs)')}>
                <Text style={styles.shopButtonText}>Alışverişe Başla</Text>
              </TouchableOpacity>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View>
                  <Text style={styles.orderNumber}>Sipariş #{item._id.slice(-6)}</Text>
                  <Text style={styles.orderDate}>{formatDate(item.createdAt)}</Text>
                </View>
                <View style={[styles.statusBadge, getStatusStyle(item.status)]}>
                  <Text style={styles.statusText}>{translateStatus(item.status)}</Text>
                </View>
              </View>

              {item.items && item.items.length > 0 && (
                <View style={styles.itemsList}>
                  {item.items.map((orderItem, index) => (
                    <View key={`${item._id}-${index}`} style={styles.itemRow}>
                      <Text style={styles.itemName} numberOfLines={1}>
                        {orderItem.productName}
                      </Text>
                      <Text style={styles.itemQty}>x{orderItem.quantity}</Text>
                      <Text style={styles.itemPrice}>{formatPrice(orderItem.price)}</Text>
                    </View>
                  ))}
                </View>
              )}

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Toplam Tutar</Text>
                <Text style={styles.totalValue}>{formatPrice(item.totalAmount)}</Text>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const translateStatus = (status: string) => {
  switch (status) {
    case 'pending':
      return 'Hazırlanıyor';
    case 'completed':
      return 'Tamamlandı';
    case 'cancelled':
      return 'İptal Edildi';
    default:
      return status;
  }
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'completed':
      return { backgroundColor: colors.success };
    case 'cancelled':
      return { backgroundColor: colors.error };
    default:
      return { backgroundColor: colors.warning };
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  title: {
    ...typography.heading2,
    color: colors.text,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  centerTitle: {
    ...typography.heading3,
    color: colors.text,
    textAlign: 'center',
  },
  centerText: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
  },
  loginButton: {
    backgroundColor: colors.brand,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  loginButtonText: {
    ...typography.button,
    color: '#ffffff',
  },
  listContent: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  orderCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.small,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderNumber: {
    ...typography.heading4,
    color: colors.text,
  },
  orderDate: {
    ...typography.bodySmall,
    color: colors.muted,
    marginTop: spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: {
    ...typography.caption,
    color: '#ffffff',
    fontWeight: '600',
  },
  itemsList: {
    gap: spacing.sm,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemName: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    marginRight: spacing.sm,
  },
  itemQty: {
    ...typography.bodySmall,
    color: colors.muted,
  },
  itemPrice: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  totalLabel: {
    ...typography.body,
    color: colors.muted,
  },
  totalValue: {
    ...typography.heading4,
    color: colors.brand,
  },
  shopButton: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.brand,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  shopButtonText: {
    ...typography.button,
    color: colors.brand,
  },
});
