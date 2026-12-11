import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { CampusTheme, Spacing } from '@/constants/theme';
import type { Category } from '@/types/category';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const [imageFailed, setImageFailed] = useState<boolean>(false);

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <View style={styles.fallbackBox}>
            <Text style={styles.fallbackInitial}>
              {category.name.slice(0, 2).toUpperCase()}
            </Text>
          </View>
        ) : (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.name} numberOfLines={2}>
          {category.name}
        </Text>
        <Text style={styles.caption}>Explore aisle</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: CampusTheme.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusTheme.border,
    overflow: 'hidden',
    marginBottom: Spacing.two + 4,
  },
  cardPressed: {
    opacity: 0.78,
  },
  imageWrapper: {
    width: '100%',
    height: 112,
    backgroundColor: CampusTheme.surfaceMuted,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallbackBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CampusTheme.tealSoft,
  },
  fallbackInitial: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusTheme.teal,
  },
  footer: {
    padding: 12,
    gap: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: CampusTheme.textPrimary,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500',
    color: CampusTheme.teal,
  },
});
