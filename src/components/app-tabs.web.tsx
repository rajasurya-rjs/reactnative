import {
  TabList,
  TabListProps,
  TabSlot,
  Tabs,
  TabTrigger,
  TabTriggerSlotProps,
} from 'expo-router/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CampusTheme, Spacing } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={styles.tabSlot} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({ children, isFocused, ...props }: TabTriggerSlotProps) {
  return (
    <Pressable
      {...(props as object)}
      style={({ pressed }) => [
        styles.tabButton,
        isFocused && styles.tabButtonActive,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>{children}</Text>
    </Pressable>
  );
}

export function CustomTabList({ children, style, ...props }: TabListProps) {
  return (
    <View {...(props as object)} style={[styles.tabBar, style]}>
      <View style={styles.tabBarInner}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabSlot: {
    flex: 1,
  },
  tabBar: {
    backgroundColor: CampusTheme.surface,
    borderTopWidth: 1,
    borderTopColor: CampusTheme.border,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  tabBarInner: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.two,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: Spacing.three,
    borderRadius: 12,
    backgroundColor: CampusTheme.surfaceMuted,
  },
  tabButtonActive: {
    backgroundColor: CampusTheme.primary,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: CampusTheme.textSecondary,
  },
  tabLabelActive: {
    color: CampusTheme.white,
  },
  pressed: {
    opacity: 0.75,
  },
});
