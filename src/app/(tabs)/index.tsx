import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryCard } from '@/components/CategoryCard';
import { BottomTabInset, CampusTheme, Spacing } from '@/constants/theme';
import { fetchCategories } from '@/services/catalog';
import type { Category } from '@/types/category';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const trimmedQuery = searchQuery.trim();

  // Live categories from Supabase, plus the state of the request.
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // Set to true when Home unmounts, so a response that arrives late is ignored.
    let cancelled = false;

    fetchCategories().then((result) => {
      if (cancelled) return;
      if (result.error !== null) {
        setErrorMessage(result.error);
      } else {
        setCategoryList(result.data);
      }
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []); // empty dependency array: fetch once per mount

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.headerCard}>
          <View style={styles.headerTopRow}>
            <View style={styles.brandBlock}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>OPEN TILL 11 PM</Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Text style={styles.locationLabel}>Campus Hub:</Text>
            <Text style={styles.locationValue}>North Quad · Library & Hostel Delivery</Text>
          </View>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.searchLabel}>Find campus essentials</Text>
          <View style={styles.searchInputRow}>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search notebooks, snacks, bottles, dorm gear..."
              placeholderTextColor={CampusTheme.textMuted}
              accessibilityLabel="Search campus essentials"
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search input"
                style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}>
                <Text style={styles.clearButtonText}>Clear</Text>
              </Pressable>
            )}
          </View>

          {trimmedQuery.length > 0 && (
            <View style={styles.previewBanner}>
              <Text style={styles.previewText}>Searching for: {trimmedQuery}</Text>
            </View>
          )}
        </View>

        <View style={styles.categorySection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            {!loading && !errorMessage && (
              <Text style={styles.sectionCount}>{categoryList.length} aisles</Text>
            )}
          </View>
          <Text style={styles.sectionIntro}>
            Tap any campus aisle below to open its category screen and browse stationery, snacks,
            study gear, bottles, and room essentials.
          </Text>

          {loading ? (
            <View style={styles.statusCard}>
              <ActivityIndicator color={CampusTheme.primary} />
              <Text style={styles.statusText}>Loading campus aisles...</Text>
            </View>
          ) : errorMessage ? (
            <View style={[styles.statusCard, styles.errorCard]} accessibilityRole="alert">
              <Text style={styles.errorTitle}>Could not load categories</Text>
              <Text style={styles.statusText}>{errorMessage}</Text>
            </View>
          ) : categoryList.length === 0 ? (
            <View style={styles.statusCard}>
              <Text style={styles.statusTitle}>No campus aisles yet</Text>
              <Text style={styles.statusText}>
                The store has not added any categories. Check back soon.
              </Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {categoryList.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onPress={handleCategoryPress}
                />
              ))}
            </View>
          )}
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
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.four,
    gap: Spacing.three,
  },
  headerCard: {
    backgroundColor: CampusTheme.primary,
    borderRadius: 18,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  brandBlock: {
    flex: 1,
    gap: 2,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: CampusTheme.white,
    letterSpacing: -0.4,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '500',
    color: '#CBD5E1',
  },
  statusBadge: {
    backgroundColor: CampusTheme.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
  },
  locationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    backgroundColor: CampusTheme.primaryDark,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  locationLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: CampusTheme.accentSoft,
  },
  locationValue: {
    fontSize: 12,
    fontWeight: '500',
    color: CampusTheme.white,
    flexShrink: 1,
  },
  searchSection: {
    backgroundColor: CampusTheme.surface,
    borderRadius: 16,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: CampusTheme.border,
    gap: Spacing.two,
  },
  searchLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: CampusTheme.textSecondary,
  },
  searchInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  searchInput: {
    flex: 1,
    backgroundColor: CampusTheme.surfaceMuted,
    borderWidth: 1,
    borderColor: CampusTheme.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: CampusTheme.textPrimary,
  },
  clearButton: {
    backgroundColor: CampusTheme.primary,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: CampusTheme.white,
  },
  pressed: {
    opacity: 0.75,
  },
  previewBanner: {
    backgroundColor: CampusTheme.tealSoft,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  previewText: {
    fontSize: 13,
    fontWeight: '600',
    color: CampusTheme.teal,
  },
  categorySection: {
    gap: Spacing.two,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: CampusTheme.textPrimary,
  },
  sectionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: CampusTheme.textMuted,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusTheme.textSecondary,
    marginBottom: Spacing.one,
  },
  statusCard: {
    backgroundColor: CampusTheme.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusTheme.border,
    padding: Spacing.three,
    alignItems: 'center',
    gap: Spacing.two,
  },
  errorCard: {
    backgroundColor: CampusTheme.dangerSoft,
    borderColor: CampusTheme.danger,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: CampusTheme.textPrimary,
    textAlign: 'center',
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: CampusTheme.danger,
    textAlign: 'center',
  },
  statusText: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusTheme.textSecondary,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
