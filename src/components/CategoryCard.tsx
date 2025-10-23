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

const { width } = Dimensions.get('window');
const CARD_WIDTH = 120;

interface CategoryCardProps {
  category: {
    _id: string;
    name: string;
    image?: string;
    productCount?: number;
    description?: string;
  };
  onPress: () => void;
  style?: any;
}

export default function CategoryCard({ category, onPress, style }: CategoryCardProps) {
  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        {category.image ? (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="grid-outline" size={24} color={colors.muted} />
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <Text style={styles.categoryName} numberOfLines={2}>
          {category.name}
        </Text>
        
        {category.productCount !== undefined && (
          <Text style={styles.productCount}>
            {category.productCount} ürün
          </Text>
        )}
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
    ...shadows.small,
  },
  imageContainer: {
    height: 80,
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
  content: {
    padding: spacing.sm,
    alignItems: 'center',
  },
  categoryName: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  productCount: {
    ...typography.caption,
    color: colors.muted,
    textAlign: 'center',
  },
});