import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { productService } from '../../src/services/api';
import ProductCard from '../../src/components/ProductCard';
import { colors, spacing, typography } from '../../src/styles/theme';

type Category = {
  _id: string;
  name: string;
  description?: string;
};

type Product = {
  _id: string;
  name: string;
  price: number;
  discountPrice?: number;
  image?: string;
  images?: string[];
  inStock: boolean;
  brand?: string;
};

export default function CategoryDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const categoryId = useMemo(() => {
    const id = params?.id;
    return Array.isArray(id) ? id[0] : id ?? '';
  }, [params]);

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!categoryId) {
      setLoading(false);
      setError('Kategori bulunamadı');
      return;
    }

    const loadCategory = async () => {
      try {
        setLoading(true);
        const [categoryResponse, productsResponse] = await Promise.all([
          productService.getCategory(categoryId),
          productService.getProducts({ category: categoryId }),
        ]);

        setCategory(categoryResponse?.category ?? categoryResponse);
        setProducts(productsResponse?.products ?? productsResponse ?? []);
        setError(null);
      } catch (err) {
        console.error('Error loading category detail:', err);
        setError('Kategori bilgileri yüklenemedi. Lütfen daha sonra tekrar deneyin.');
      } finally {
        setLoading(false);
      }
    };

    loadCategory();
  }, [categoryId]);

  const onRefresh = async () => {
    if (!categoryId) return;
    setRefreshing(true);
    try {
      const productsResponse = await productService.getProducts({ category: categoryId });
      setProducts(productsResponse?.products ?? productsResponse ?? []);
    } catch (err) {
      console.error('Error refreshing category products:', err);
    } finally {
      setRefreshing(false);
    }
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      onPress={() => router.push(`/product/${item._id}`)}
      style={styles.productCard}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>{category?.name ?? 'Kategori'}</Text>
        <View style={styles.backButton} />
      </View>

      {category?.description && (
        <View style={styles.descriptionCard}>
          <Text style={styles.description}>{category.description}</Text>
        </View>
      )}

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color={colors.error} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          numColumns={2}
          keyExtractor={item => item._id}
          renderItem={renderProduct}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="cube-outline" size={64} color={colors.muted} />
              <Text style={styles.emptyTitle}>Bu kategoride ürün yok</Text>
              <Text style={styles.emptySubtitle}>Yeni ürünler eklendiğinde burada görünecek.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backButton: {
    padding: spacing.sm,
  },
  title: {
    ...typography.heading3,
    color: colors.text,
  },
  descriptionCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.lg,
  },
  description: {
    ...typography.body,
    color: colors.textLight,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  errorText: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  productCard: {
    marginBottom: spacing.lg,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.xxxl,
  },
  emptyTitle: {
    ...typography.heading3,
    color: colors.muted,
    marginTop: spacing.lg,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
