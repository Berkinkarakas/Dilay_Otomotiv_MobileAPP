import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../../src/styles/theme';
import { productService } from '../../src/services/api';
import CategoryCard from '../../src/components/CategoryCard';
import SearchBar from '../../src/components/SearchBar';

const { width } = Dimensions.get('window');

export default function CategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCategories, setFilteredCategories] = useState([]);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const response = await productService.getCategories();
      setCategories(response || []);
      setFilteredCategories(response || []);
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    // Filter categories based on search query
    if (searchQuery.trim()) {
      const filtered = categories.filter((category: any) =>
        category.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCategories(filtered);
    } else {
      setFilteredCategories(categories);
    }
  }, [searchQuery, categories]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCategories();
    setRefreshing(false);
  };

  const handleCategoryPress = (category: any) => {
    router.push(`/products?category=${category._id}&categoryName=${encodeURIComponent(category.name)}`);
  };

  const handleSearch = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query)}&type=category`);
  };

  const renderCategoryItem = ({ item }: { item: any }) => (
    <View style={styles.categoryItemContainer}>
      <TouchableOpacity
        style={styles.categoryItem}
        onPress={() => handleCategoryPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.categoryContent}>
          <View style={styles.categoryIcon}>
            <Ionicons name="grid-outline" size={24} color={colors.brand} />
          </View>
          <View style={styles.categoryInfo}>
            <Text style={styles.categoryName}>{item.name}</Text>
            {item.description && (
              <Text style={styles.categoryDescription} numberOfLines={2}>
                {item.description}
              </Text>
            )}
            {item.productCount !== undefined && (
              <Text style={styles.productCount}>
                {item.productCount} ürün
              </Text>
            )}
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.muted} />
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Kategoriler</Text>
      <Text style={styles.subtitle}>
        {filteredCategories.length} kategori bulundu
      </Text>
      <SearchBar
        placeholder="Kategori ara..."
        onSearch={handleSearch}
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.searchBar}
      />
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="grid-outline" size={64} color={colors.muted} />
      <Text style={styles.emptyTitle}>
        {searchQuery ? 'Kategori bulunamadı' : 'Henüz kategori yok'}
      </Text>
      <Text style={styles.emptySubtitle}>
        {searchQuery
          ? 'Arama kriterlerinizi değiştirip tekrar deneyin'
          : 'Kategoriler yüklenirken bir sorun oluştu'}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredCategories}
        renderItem={renderCategoryItem}
        keyExtractor={(item: any) => item._id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContainer: {
    paddingBottom: spacing.xl,
  },
  header: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
  },
  title: {
    ...typography.heading2,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.muted,
    marginBottom: spacing.lg,
  },
  searchBar: {
    marginBottom: spacing.sm,
  },
  categoryItemContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
  },
  categoryItem: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceSoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    ...typography.heading4,
    color: colors.text,
    marginBottom: 4,
  },
  categoryDescription: {
    ...typography.bodySmall,
    color: colors.muted,
    marginBottom: 4,
  },
  productCount: {
    ...typography.caption,
    color: colors.brand,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.lg,
  },
  emptyTitle: {
    ...typography.heading3,
    color: colors.muted,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
  },
});