import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, CampusTheme, Spacing } from '@/constants/theme';

export default function HomeScreen() {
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
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles, dorm gear..."
            placeholderTextColor={CampusTheme.textMuted}
            accessibilityLabel="Search campus essentials"
          />
        </View>

        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Browse everyday essentials curated for lecture halls, late-night lab sessions, and
            hostel rooms. Select from stationery, study gear, hydration bottles, snacks, and room
            supplies right from one campus shelf.
          </Text>

          <View style={styles.infoBanner}>
            <Text style={styles.infoBannerTitle}>Campus Essentials Catalog</Text>
            <Text style={styles.infoBannerText}>
              Quick pickup at North Quad Student Center or doorstep drop across campus hostels.
            </Text>
          </View>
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
  searchInput: {
    backgroundColor: CampusTheme.surfaceMuted,
    borderWidth: 1,
    borderColor: CampusTheme.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: CampusTheme.textPrimary,
  },
  categorySection: {
    backgroundColor: CampusTheme.surface,
    borderRadius: 16,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: CampusTheme.border,
    gap: Spacing.two,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: CampusTheme.textPrimary,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 21,
    color: CampusTheme.textSecondary,
  },
  infoBanner: {
    marginTop: Spacing.one,
    backgroundColor: CampusTheme.tealSoft,
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },
  infoBannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: CampusTheme.teal,
  },
  infoBannerText: {
    fontSize: 13,
    lineHeight: 19,
    color: CampusTheme.textPrimary,
  },
});
