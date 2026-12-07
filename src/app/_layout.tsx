import { Stack } from 'expo-router';

import { CampusTheme } from '@/constants/theme';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: CampusTheme.primary },
        headerTintColor: CampusTheme.white,
        headerTitleStyle: { fontWeight: '700' },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
    </Stack>
  );
}
