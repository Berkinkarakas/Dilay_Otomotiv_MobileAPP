import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
import ProductCard from '../../src/components/ProductCard';
import SearchBar from '../../src/components/SearchBar';
import { colors, spacing, typography } from '../../src/styles/theme';
import { productService } from '../../src/services/api';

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

type ProductsResponse = {
  products: Product[];
  total?: number;
};

export default function ProductsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filterParams = useMemo(() => {
    const result: Record<string, any> = {};

    const popular = params?.popular;
    if (popular === 'true') {
      result.popular = true;
    }

    const category = params?.category;
    if (typeof category === 'string' && category.length > 0) {
      result.category = category;
    }

    const search = params?.q;
    if (typeof search === 'string' && search.length > 0) {
      result.q = search;
    }

    return result;
  }, [params]);

  const title = useMemo(() => {
    if (params?.categoryName && typeof params.categoryName === 'string') {
      return params.categoryName;
    }
    if (params?.popular === 'true') {
      return 'Popüler Ürünler';
    }
    return 'Ürünler';
  }, [params]);

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response: ProductsResponse = await productService.getProducts(filterParams);
      setProducts(response.products ?? response ?? []);
    } catch (err) {
      console.error('Error loading products:', err);
      setError('Ürünler yüklenirken bir sorun oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  }, [filterParams]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  };

  const handleSearch = (query: string) => {
    const trimmed = query.trim();
    const nextParams: Record<string, string> = {};

    if (params?.popular === 'true') {
      nextParams.popular = 'true';
    }
    if (typeof params?.category === 'string') {
      nextParams.category = params.category;
    }
    if (typeof params?.categoryName === 'string') {
      nextParams.categoryName = params.categoryName;
    }
    if (trimmed.length > 0) {
      nextParams.q = trimmed;
    }

    router.setParams(nextParams);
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
        <Text style={styles.title}>{title}</Text>
        <View style={styles.backButton} />
      </View>

      <SearchBar
        placeholder="Ürün ara..."
        onSearch={handleSearch}
        value={typeof params?.q === 'string' ? params.q : ''}
        style={styles.searchBar}
      />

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
              <Text style={styles.emptyTitle}>Ürün bulunamadı</Text>
              <Text style={styles.emptySubtitle}>Filtreleri değiştirerek tekrar deneyin.</Text>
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
  searchBar: {
    marginHorizontal: spacing.lg,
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
