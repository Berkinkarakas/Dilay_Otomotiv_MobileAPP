import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import SearchBar from '../src/components/SearchBar';
import ProductCard from '../src/components/ProductCard';
import { colors, spacing, typography } from '../src/styles/theme';
import { productService } from '../src/services/api';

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

export default function SearchScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const initialQuery = useMemo(() => {
    const q = params?.q;
    return typeof q === 'string' ? q : '';
  }, [params]);

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(initialQuery.length > 0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
  }, [initialQuery]);

  const handleSearch = async (value: string) => {
    const trimmed = value.trim();
    setQuery(value);
    if (trimmed.length === 0) {
      setResults([]);
      setSearched(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSearched(true);
      const response = await productService.searchProducts(trimmed);
      setResults(response?.products ?? response ?? []);
    } catch (err) {
      console.error('Search error:', err);
      setError('Arama sırasında bir sorun oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Arama</Text>
      </View>

      <SearchBar
        placeholder="Ürün, marka veya kategori ara..."
        onSearch={handleSearch}
        value={query}
        onChangeText={setQuery}
        style={styles.searchBar}
      />

      {loading ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color={colors.brand} />
          <Text style={styles.stateText}>Ürünler aranıyor...</Text>
        </View>
      ) : error ? (
        <View style={styles.stateContainer}>
          <Ionicons name="alert-circle-outline" size={48} color={colors.error} />
          <Text style={styles.stateText}>{error}</Text>
        </View>
      ) : results.length === 0 ? (
        <View style={styles.stateContainer}>
          <Ionicons name={searched ? 'search-outline' : 'search-circle-outline'} size={64} color={colors.muted} />
          <Text style={styles.stateTitle}>
            {searched ? 'Sonuç bulunamadı' : 'Aramaya başlayın'}
          </Text>
          <Text style={styles.stateText}>
            {searched ? 'Farklı bir arama deneyin.' : 'Ürün adı, marka veya kategori yazın.'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          numColumns={2}
          keyExtractor={item => item._id}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => router.push(`/product/${item._id}`)}
              style={styles.productCard}
            />
          )}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    ...typography.heading2,
    color: colors.text,
  },
  searchBar: {
    marginHorizontal: spacing.lg,
  },
  stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  stateTitle: {
    ...typography.heading3,
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  stateText: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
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
});
