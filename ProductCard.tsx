import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/theme';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../hooks/useFavorites';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.lg * 3) / 2;

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    price: number;
    discountPrice?: number;
    image?: string;
    images?: string[];
    inStock: boolean;
    isPopular?: boolean;
    category?: string;
    brand?: string;
  };
  onPress: () => void;
  style?: any;
}

export default function ProductCard({ product, onPress, style }: ProductCardProps) {
  const { addToCart, isLoading: cartLoading } = useCart();
  const { isFavorite, toggleFavorite, isLoading: favLoading } = useFavorites();
  
  const productImage = product.image || (product.images && product.images[0]);
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const displayPrice = hasDiscount ? product.discountPrice : product.price;
  const isFav = isFavorite(product._id);

  const handleAddToCart = async () => {
    if (product.inStock && !cartLoading) {
      await addToCart(product._id, 1);
    }
  };

  const handleToggleFavorite = async () => {
    if (!favLoading) {
      await toggleFavorite(product._id);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
    }).format(price);
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        {productImage ? (
          <Image
            source={{ uri: productImage }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="image-outline" size={32} color={colors.muted} />
          </View>
        )}
        
        {/* Favorite Button */}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleToggleFavorite}
          disabled={favLoading}
        >
          <Ionicons
            name={isFav ? 'heart' : 'heart-outline'}
            size={20}
            color={isFav ? colors.error : colors.muted}
          />
        </TouchableOpacity>
        
        {/* Discount Badge */}
        {hasDiscount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              %{Math.round(((product.price - product.discountPrice!) / product.price) * 100)}
            </Text>
          </View>
        )}
        
        {/* Stock Status */}
        {!product.inStock && (
          <View style={styles.stockOverlay}>
            <Text style={styles.stockText}>Stokta Yok</Text>
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <Text style={styles.productName} numberOfLines={2}>
          {product.name}
        </Text>
        
        {product.brand && (
          <Text style={styles.brandName} numberOfLines={1}>
            {product.brand}
          </Text>
        )}
        
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{formatPrice(displayPrice)}</Text>
          {hasDiscount && (
            <Text style={styles.originalPrice}>
              {formatPrice(product.price)}
            </Text>
          )}
        </View>
        
        <TouchableOpacity
          style={[
            styles.addToCartButton,
            !product.inStock && styles.disabledButton,
          ]}
          onPress={handleAddToCart}
          disabled={!product.inStock || cartLoading}
        >
          <Ionicons
            name="bag-add-outline"
            size={16}
            color={product.inStock ? '#ffffff' : colors.muted}
          />
          <Text
            style={[
              styles.addToCartText,
              !product.inStock && styles.disabledText,
            ]}
          >
            {product.inStock ? 'Sepete Ekle' : 'Stokta Yok'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginRight: spacing.md,
    marginBottom: spacing.md,
    ...shadows.medium,
  },
  imageContainer: {
    position: 'relative',
    height: 160,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surfaceSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.error,
    borderRadius: borderRadius.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  discountText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  stockOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: spacing.xs,
    alignItems: 'center',
  },
  stockText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
  content: {
    padding: spacing.md,
  },
  productName: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '500',
    marginBottom: spacing.xs,
    height: 40, // Fixed height for 2 lines
  },
  brandName: {
    ...typography.caption,
    color: colors.muted,
    marginBottom: spacing.xs,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  price: {
    ...typography.heading4,
    color: colors.brand,
    fontWeight: 'bold',
  },
  originalPrice: {
    ...typography.caption,
    color: colors.muted,
    textDecorationLine: 'line-through',
    marginLeft: spacing.xs,
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
    borderRadius: borderRadius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  disabledButton: {
    backgroundColor: colors.surfaceSoft,
  },
  addToCartText: {
    ...typography.caption,
    color: '#ffffff',
    fontWeight: '500',
    marginLeft: 4,
  },
  disabledText: {
    color: colors.muted,
  },
});