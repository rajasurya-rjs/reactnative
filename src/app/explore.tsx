import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, CampusTheme, Spacing } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Text style={styles.title}>Explore CampusStore</Text>
          <Text style={styles.subtitle}>
            Your campus pickup counters, hostel delivery zones, and late-night study essentials
            guide.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pickup Counters</Text>
          <Text style={styles.cardItem}>North Quad Student Hub · 8:00 AM – 11:00 PM</Text>
          <Text style={styles.cardItem}>Central Library Kiosk · 9:00 AM – 9:30 PM</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Campus Aisles</Text>
          <Text style={styles.cardItem}>
            Stationery, Midnight Snacks, Study Gear, Hydration Bottles, and Room Essentials.
          </Text>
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
  heroCard: {
    backgroundColor: CampusTheme.primary,
    borderRadius: 18,
    padding: Spacing.three,
    gap: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusTheme.white,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#CBD5E1',
  },
  card: {
    backgroundColor: CampusTheme.surface,
    borderRadius: 16,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: CampusTheme.border,
    gap: Spacing.two,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: CampusTheme.textPrimary,
  },
  cardItem: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusTheme.textSecondary,
  },
});
