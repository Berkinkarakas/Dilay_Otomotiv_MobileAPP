import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../src/styles/theme';
import { useAuth } from '../src/contexts/AuthContext';
import { useFavorites } from '../src/hooks/useFavorites';
import { productService } from '../src/services/api';
import ProductCard from '../src/components/ProductCard';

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

export default function FavoritesScreen() {
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const { favorites, refreshFavorites, isLoading: favoritesLoading } = useFavorites();
  const [favoriteProducts, setFavoriteProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoggedIn) {
      refreshFavorites();
    }
  }, [isLoggedIn]);

  useEffect(() => {
    const loadDetails = async () => {
      if (!isLoggedIn || favorites.length === 0) {
        setFavoriteProducts([]);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const results = await Promise.all(
          favorites.map(async (id) => {
            try {
              const response = await productService.getProduct(id);
              return response?.product ?? response;
            } catch (err) {
              console.warn('Favorite product could not be loaded:', id, err);
              return null;
            }
          })
        );
        setFavoriteProducts(results.filter(Boolean) as Product[]);
      } catch (err) {
        console.error('Error loading favorites:', err);
        setError('Favorileriniz yüklenemedi. Lütfen tekrar deneyin.');
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [favorites, isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Ionicons name="heart-outline" size={64} color={colors.muted} />
          <Text style={styles.centerTitle}>Favorilerinizi görmek için giriş yapın</Text>
          <TouchableOpacity style={styles.loginButton} onPress={() => router.push('/auth/login?returnTo=/favorites')}>
            <Text style={styles.loginButtonText}>Giriş Yap</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorilerim</Text>
        <TouchableOpacity onPress={refreshFavorites}>
          <Ionicons name="refresh" size={24} color={colors.brand} />
        </TouchableOpacity>
      </View>

      {(loading || favoritesLoading) ? (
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
          data={favoriteProducts}
          numColumns={2}
          keyExtractor={item => item._id}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          ListEmptyComponent={
            <View style={styles.center}>
              <Ionicons name="heart-dislike-outline" size={64} color={colors.muted} />
              <Text style={styles.centerTitle}>Henüz favori ürününüz yok</Text>
              <Text style={styles.centerText}>Beğendiğiniz ürünleri favorilere ekleyin.</Text>
              <TouchableOpacity style={styles.shopButton} onPress={() => router.push('/(tabs)')}>
                <Text style={styles.shopButtonText}>Ürünleri Keşfet</Text>
              </TouchableOpacity>
            </View>
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => router.push(`/product/${item._id}`)}
              style={styles.productCard}
            />
          )}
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
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: 12,
  },
  loginButtonText: {
    ...typography.button,
    color: '#ffffff',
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
  shopButton: {
    borderRadius: 12,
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
