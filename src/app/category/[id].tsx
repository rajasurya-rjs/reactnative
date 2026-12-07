import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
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
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFoundContainer}>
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
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.heroCard}>
            <Text style={styles.aisleLabel}>CAMPUS AISLE</Text>
            <Text style={styles.categoryTitle}>{category.name}</Text>
            <Text style={styles.categoryCountText}>
              {categoryProducts.length === 1
                ? '1 campus essential available'
                : `${categoryProducts.length} campus essentials available`}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyStateCard}>
            <View style={styles.emptyBadge}>
              <Text style={styles.emptyBadgeText}>NO PRODUCTS LISTED</Text>
            </View>
            <Text style={styles.emptyTitle}>Nothing in {category.name} yet</Text>
            <Text style={styles.emptyText}>
              This valid campus aisle currently has zero products in stock. Check back soon or
              explore another category from Home.
            </Text>
            <Pressable
              onPress={handleBackHome}
              accessibilityRole="button"
              accessibilityLabel="Browse Other Categories"
              style={({ pressed }) => [styles.emptyActionButton, pressed && styles.pressed]}>
              <Text style={styles.emptyActionText}>Browse Other Categories</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardColumn}>
            <ProductCard product={item} onAdd={handleAddProduct} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CampusTheme.background,
  },
  listContent: {
    padding: Spacing.three,
    flexGrow: 1,
  },
  heroCard: {
    backgroundColor: CampusTheme.primary,
    borderRadius: 18,
    padding: Spacing.three,
    gap: 6,
    marginBottom: Spacing.three,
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
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: Spacing.three,
  },
  cardColumn: {
    width: '48.2%',
  },
  emptyStateCard: {
    backgroundColor: CampusTheme.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: CampusTheme.border,
    padding: Spacing.four,
    alignItems: 'center',
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  emptyBadge: {
    backgroundColor: CampusTheme.accentSoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  emptyBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: CampusTheme.textPrimary,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusTheme.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.one,
  },
  emptyActionButton: {
    backgroundColor: CampusTheme.teal,
    paddingHorizontal: Spacing.three,
    paddingVertical: 11,
    borderRadius: 12,
  },
  emptyActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: CampusTheme.white,
  },
  notFoundContainer: {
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
