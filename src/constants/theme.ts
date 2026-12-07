import { Platform } from 'react-native';

export const CampusTheme = {
  primary: '#1E3A5F',
  primaryDark: '#142942',
  accent: '#D97706',
  accentSoft: '#FEF3C7',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  background: '#F6F8FB',
  surface: '#FFFFFF',
  surfaceMuted: '#EEF2F7',
  border: '#E2E8F0',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  white: '#FFFFFF',
  danger: '#B91C1C',
  dangerSoft: '#FEE2E2',
} as const;

export const Colors = {
  light: {
    text: '#0F172A',
    background: '#FFFFFF',
    backgroundElement: '#EEF2F7',
    backgroundSelected: '#DCE4F0',
    textSecondary: '#475569',
  },
  dark: {
    text: '#F8FAFC',
    background: '#0F172A',
    backgroundElement: '#1E293B',
    backgroundSelected: '#334155',
    textSecondary: '#CBD5E1',
  },
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
