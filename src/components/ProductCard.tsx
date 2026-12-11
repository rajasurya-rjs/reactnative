import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { CampusTheme, Spacing } from '@/constants/theme';
import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

// 149 -> "₹149", 49.5 -> "₹49.50"
function formatPrice(price: number): string {
  return `₹${Number.isInteger(price) ? price : price.toFixed(2)}`;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState<boolean>(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <View style={styles.fallbackBox}>
            <Text style={styles.fallbackText}>
              {product.name.slice(0, 2).toUpperCase()}
            </Text>
          </View>
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        )}
      </View>

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity} numberOfLines={1}>
          {product.quantity}
        </Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          <Pressable
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}>
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: CampusTheme.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusTheme.border,
    overflow: 'hidden',
  },
  imageWrapper: {
    width: '100%',
    height: 120,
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
    backgroundColor: CampusTheme.accentSoft,
  },
  fallbackText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#92400E',
  },
  details: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
    gap: 6,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: CampusTheme.textPrimary,
    lineHeight: 19,
  },
  quantity: {
    fontSize: 12,
    color: CampusTheme.textMuted,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: CampusTheme.textPrimary,
  },
  addButton: {
    backgroundColor: CampusTheme.teal,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '800',
    color: CampusTheme.white,
    letterSpacing: 0.4,
  },
  pressed: {
    opacity: 0.78,
  },
});
