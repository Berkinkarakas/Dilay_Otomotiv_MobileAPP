import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../../src/styles/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { productService } from '../../src/services/api';
import ProductCard from '../../src/components/ProductCard';
import SearchBar from '../../src/components/SearchBar';
import CategoryCard from '../../src/components/CategoryCard';
import HeroSlider from '../../src/components/HeroSlider';

const { width } = Dimensions.get('window');

export default function HomePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [popularProducts, setPopularProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load popular products
      const productsData = await productService.getProducts({ popular: true, limit: 10 });
      setPopularProducts(productsData.products || []);
      
      // Load categories (first 6)
      const categoriesData = await productService.getCategories({ limit: 6 });
      setCategories(categoriesData || []);
      
    } catch (error) {
      console.error('Error loading home data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleSearch = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const renderProductItem = ({ item }: { item: any }) => (
    <ProductCard
      product={item}
      onPress={() => router.push(`/product/${item._id}`)}
    />
  );

  const renderCategoryItem = ({ item }: { item: any }) => (
    <CategoryCard
      category={item}
      onPress={() => router.push(`/categories/${item._id}`)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>
                {user ? `Merhaba, ${user.firstName}` : 'Merhaba!'}
              </Text>
              <Text style={styles.subtitle}>Dilay Otomotiv'e Hoşgeldin</Text>
            </View>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={() => router.push('/notifications')}
            >
              <Ionicons name="notifications-outline" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>
          
          {/* Search Bar */}
          <SearchBar
            placeholder="Ürün, marka veya kategori ara..."
            onSearch={handleSearch}
          />
        </View>

        {/* Hero Slider */}
        <HeroSlider />

        {/* Categories Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Kategoriler</Text>
            <TouchableOpacity onPress={() => router.push('/categories')}>
              <Text style={styles.sectionLink}>Tümünü Gör</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item._id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          />
        </View>

        {/* Popular Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popüler Ürünler</Text>
            <TouchableOpacity onPress={() => router.push('/products?popular=true')}>
              <Text style={styles.sectionLink}>Tümünü Gör</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={popularProducts}
            renderItem={renderProductItem}
            keyExtractor={(item) => item._id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsContainer}
          />
        </View>

        {/* Services Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hizmetlerimiz</Text>
          <View style={styles.servicesGrid}>
            <TouchableOpacity
              style={styles.serviceCard}
              onPress={() => router.push('/tow-truck')}
            >
              <Ionicons name="car-outline" size={32} color={colors.brand} />
              <Text style={styles.serviceTitle}>7/24 Çekici</Text>
              <Text style={styles.serviceSubtitle}>Acil durumlarda yanınızdayız</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.serviceCard}
              onPress={() => router.push('/contact')}
            >
              <Ionicons name="call-outline" size={32} color={colors.brand} />
              <Text style={styles.serviceTitle}>İletişim</Text>
              <Text style={styles.serviceSubtitle}>Sorularınız için bizi arayın</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    backgroundColor: '#ffffff',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.heading2,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.muted,
    marginTop: 4,
  },
  notificationButton: {
    padding: 8,
  },
  section: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text,
  },
  sectionLink: {
    ...typography.body,
    color: colors.brand,
    fontWeight: '500',
  },
  categoriesContainer: {
    paddingRight: spacing.lg,
  },
  productsContainer: {
    paddingRight: spacing.lg,
  },
  servicesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  serviceCard: {
    width: (width - spacing.lg * 3) / 2,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: spacing.lg,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceTitle: {
    ...typography.heading4,
    color: colors.text,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  serviceSubtitle: {
    ...typography.caption,
    color: colors.muted,
    marginTop: 4,
    textAlign: 'center',
  },
});