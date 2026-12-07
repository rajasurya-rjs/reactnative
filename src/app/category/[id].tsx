import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { CampusTheme, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const categoryId = typeof id === 'string' ? id : id?.[0];
  const category = categories.find((item) => item.id === categoryId);
  const categoryProducts = products.filter((product) => product.categoryId === category?.id);

  const handleBackHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleAddProduct = (product: Product) => {
    Alert.alert('Coming Soon', `${product.name} — cart is coming soon!`);
  };

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.emptyContainer}>
          <View style={styles.notFoundBadge}>
            <Text style={styles.notFoundBadgeText}>UNKNOWN AISLE</Text>
          </View>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            No CampusStore aisle matches ID "{categoryId ?? 'unknown'}". Return to Home to browse
            available categories.
          </Text>
          <Pressable
            onPress={handleBackHome}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Text style={styles.aisleLabel}>CAMPUS AISLE</Text>
          <Text style={styles.categoryTitle}>{category.name}</Text>
          <Text style={styles.categoryCountText}>
            {categoryProducts.length} essentials in this category
          </Text>
        </View>

        <View style={styles.list}>
          {categoryProducts.map((product) => (
            <View key={product.id} style={styles.cardWrapper}>
              <ProductCard product={product} onAdd={handleAddProduct} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CampusTheme.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  heroCard: {
    backgroundColor: CampusTheme.primary,
    borderRadius: 18,
    padding: Spacing.three,
    gap: 6,
  },
  aisleLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: CampusTheme.accentSoft,
    letterSpacing: 0.6,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: CampusTheme.white,
  },
  categoryCountText: {
    fontSize: 13,
    color: '#CBD5E1',
  },
  list: {
    gap: Spacing.three,
  },
  cardWrapper: {
    width: '100%',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.four,
    gap: Spacing.two,
  },
  notFoundBadge: {
    backgroundColor: CampusTheme.dangerSoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  notFoundBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: CampusTheme.danger,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusTheme.textPrimary,
    textAlign: 'center',
  },
  notFoundText: {
    fontSize: 14,
    lineHeight: 21,
    color: CampusTheme.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.two,
  },
  backButton: {
    backgroundColor: CampusTheme.primary,
    paddingHorizontal: Spacing.four,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: CampusTheme.white,
  },
  pressed: {
    opacity: 0.78,
  },
});
