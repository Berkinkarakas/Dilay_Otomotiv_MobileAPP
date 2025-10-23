import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors, spacing, typography, borderRadius } from '../../src/styles/theme';
import { productService } from '../../src/services/api';
import { useCart } from '../../src/contexts/CartContext';
import { useFavorites } from '../../src/hooks/useFavorites';

const { width } = Dimensions.get('window');

interface ProductDetail {
  _id: string;
  name: string;
  description?: string;
  price: number;
  discountPrice?: number;
  images?: string[];
  image?: string;
  brand?: string;
  category?: { _id: string; name: string } | string;
  specifications?: Record<string, string>;
  inStock: boolean;
}

export default function ProductDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const productId = useMemo(() => {
    const id = params?.id;
    if (Array.isArray(id)) {
      return id[0];
    }
    return id ?? '';
  }, [params]);

  const { addToCart, isLoading: cartLoading } = useCart();
  const { isFavorite, toggleFavorite, isLoading: favLoading } = useFavorites();

  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) {
      setLoading(false);
      setError('Ürün bulunamadı');
      return;
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productService.getProduct(productId);
        setProduct(response?.product ?? response);
        setError(null);
      } catch (err) {
        console.error('Error loading product detail:', err);
        setError('Ürün bilgileri yüklenemedi. Lütfen daha sonra tekrar deneyin.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleAddToCart = async () => {
    if (product && product.inStock && !cartLoading) {
      await addToCart(product._id, 1);
    }
  };

  const handleToggleFavorite = async () => {
    if (product && !favLoading) {
      await toggleFavorite(product._id);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
    }).format(price);
  };

  const renderImageGallery = () => {
    const images = product?.images?.length ? product?.images : product?.image ? [product.image] : [];

    if (!images || images.length === 0) {
      return (
        <View style={styles.placeholderImage}>
          <Ionicons name="image-outline" size={48} color={colors.muted} />
        </View>
      );
    }

    return (
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.gallery}
      >
        {images.map((uri, index) => (
          <Image
            key={`${uri}-${index}`}
            source={{ uri }}
            style={styles.productImage}
            resizeMode="cover"
          />
        ))}
      </ScrollView>
    );
  };

  const renderSpecifications = () => {
    if (!product?.specifications || Object.keys(product.specifications).length === 0) {
      return null;
    }

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Özellikler</Text>
        {Object.entries(product.specifications).map(([key, value]) => (
          <View key={key} style={styles.specRow}>
            <Text style={styles.specKey}>{key}</Text>
            <Text style={styles.specValue}>{value}</Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Ürün Detayı
        </Text>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleToggleFavorite}
          disabled={!product || favLoading}
        >
          <Ionicons
            name={product && isFavorite(product._id) ? 'heart' : 'heart-outline'}
            size={24}
            color={colors.error}
          />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color={colors.error} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : product ? (
        <ScrollView showsVerticalScrollIndicator={false}>
          {renderImageGallery()}

          <View style={styles.content}>
            <Text style={styles.productName}>{product.name}</Text>

            {product.brand && <Text style={styles.brandText}>{product.brand}</Text>}

            <View style={styles.priceRow}>
              <Text style={styles.price}>
                {formatPrice(product.discountPrice && product.discountPrice < product.price
                  ? product.discountPrice
                  : product.price)}
              </Text>
              {product.discountPrice && product.discountPrice < product.price && (
                <Text style={styles.originalPrice}>{formatPrice(product.price)}</Text>
              )}
            </View>

            <View style={styles.statusRow}>
              <View style={[styles.statusBadge, product.inStock ? styles.inStock : styles.outOfStock]}>
                <Ionicons
                  name={product.inStock ? 'checkmark-circle' : 'close-circle'}
                  size={18}
                  color="#ffffff"
                />
                <Text style={styles.statusText}>{product.inStock ? 'Stokta Var' : 'Stokta Yok'}</Text>
              </View>

              {typeof product.category === 'object' && product.category?._id && (
                <TouchableOpacity
                  onPress={() => router.push(`/categories/${product.category._id}`)}
                  style={styles.categoryPill}
                >
                  <Ionicons name="pricetag-outline" size={16} color={colors.brand} />
                  <Text style={styles.categoryText}>{product.category.name}</Text>
                </TouchableOpacity>
              )}
            </View>

            {product.description && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Açıklama</Text>
                <Text style={styles.description}>{product.description}</Text>
              </View>
            )}

            {renderSpecifications()}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Ürün bulunamadı.</Text>
        </View>
      )}

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.addToCartButton, (!product?.inStock || cartLoading) && styles.disabledButton]}
          onPress={handleAddToCart}
          disabled={!product?.inStock || cartLoading}
        >
          {cartLoading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <>
              <Ionicons name="bag-add-outline" size={20} color="#ffffff" />
              <Text style={styles.addToCartText}>Sepete Ekle</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
  },
  backButton: {
    padding: spacing.sm,
  },
  headerTitle: {
    ...typography.heading3,
    flex: 1,
    textAlign: 'center',
    color: colors.text,
  },
  favoriteButton: {
    padding: spacing.sm,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  errorText: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  gallery: {
    height: width * 0.75,
    backgroundColor: colors.surface,
  },
  productImage: {
    width,
    height: width * 0.75,
  },
  placeholderImage: {
    width,
    height: width * 0.75,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: spacing.lg,
  },
  productName: {
    ...typography.heading2,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  brandText: {
    ...typography.body,
    color: colors.muted,
    marginBottom: spacing.md,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  price: {
    ...typography.heading2,
    color: colors.brand,
    marginRight: spacing.sm,
  },
  originalPrice: {
    ...typography.body,
    color: colors.muted,
    textDecorationLine: 'line-through',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.full,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    marginRight: spacing.md,
    gap: spacing.xs,
  },
  inStock: {
    backgroundColor: colors.success,
  },
  outOfStock: {
    backgroundColor: colors.error,
  },
  statusText: {
    ...typography.bodySmall,
    color: '#ffffff',
    fontWeight: '600',
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryText: {
    ...typography.bodySmall,
    color: colors.brand,
    fontWeight: '600',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.textLight,
    lineHeight: 22,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  specKey: {
    ...typography.bodySmall,
    color: colors.muted,
  },
  specValue: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '500',
    maxWidth: '60%',
    textAlign: 'right',
  },
  footer: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  addToCartText: {
    ...typography.button,
    color: '#ffffff',
  },
  disabledButton: {
    backgroundColor: colors.muted,
  },
});
