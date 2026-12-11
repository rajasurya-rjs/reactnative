import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { CampusTheme, Spacing } from '@/constants/theme';
import { fetchCategoryWithProducts } from '@/services/catalog';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

// One cell of the two-column grid. product is null only for the invisible
// layout cell that fills an odd last row; it never comes from the database.
type GridCell = { key: string; product: Product | null };

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const routeId = (typeof id === 'string' ? id : id?.[0]) ?? '';

  const [category, setCategory] = useState<Category | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // Set to true when the id changes or the screen unmounts, so an older,
    // slower response can never overwrite the data of the current category.
    let cancelled = false;

    // Reset everything from the previous category before loading the new one.
    setLoading(true);
    setErrorMessage(null);
    setCategory(null);
    setCategoryProducts([]);

    fetchCategoryWithProducts(routeId).then((result) => {
      if (cancelled) return;
      if (result.error !== null) {
        setErrorMessage(result.error);
      } else {
        setCategory(result.data.category);
        setCategoryProducts(result.data.products);
      }
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [routeId]); // fetch again whenever the route id changes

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

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centeredContainer}>
          <ActivityIndicator size="large" color={CampusTheme.primary} />
          <Text style={styles.statusText}>Loading campus aisle...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (errorMessage) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centeredContainer} accessibilityRole="alert">
          <View style={styles.notFoundBadge}>
            <Text style={styles.notFoundBadgeText}>CONNECTION PROBLEM</Text>
          </View>
          <Text style={styles.notFoundTitle}>Could not load this aisle</Text>
          <Text style={styles.notFoundText}>{errorMessage}</Text>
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

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centeredContainer}>
          <View style={styles.notFoundBadge}>
            <Text style={styles.notFoundBadgeText}>UNKNOWN AISLE</Text>
          </View>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            No CampusStore aisle matches ID "{routeId || 'unknown'}". Return to Home to browse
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

  // Layout only: with an odd number of products, add one empty cell so the last
  // card keeps the same width as the others. The real products are untouched.
  const gridCells: GridCell[] = categoryProducts.map((product) => ({
    key: `product-${product.id}`,
    product,
  }));
  if (gridCells.length % 2 !== 0) {
    gridCells.push({ key: 'layout-spacer', product: null });
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <FlatList
        data={gridCells}
        keyExtractor={(item) => item.key}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.heroCard}>
            <Text style={styles.aisleLabel}>CAMPUS AISLE</Text>
            <Text style={styles.categoryTitle}>{category.name}</Text>
            {/* Count the real products, never the layout cell. */}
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
            {item.product ? <ProductCard product={item.product} onAdd={handleAddProduct} /> : null}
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
    gap: Spacing.three,
    marginBottom: Spacing.three,
  },
  cardColumn: {
    // Both cells in a row share the width equally, including the empty layout cell.
    flex: 1,
    minWidth: 0,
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
  centeredContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.four,
    gap: Spacing.two,
  },
  statusText: {
    fontSize: 14,
    color: CampusTheme.textSecondary,
    textAlign: 'center',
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
