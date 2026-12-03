import type { TextStyle } from 'react-native';

// Text colors are chosen to keep a contrast ratio of at least 4.5:1 against `background`.
export const colors = {
  background: '#0a0f1a',
  surface: '#111a2b',
  border: '#1f2a3d',
  text: '#e2e8f0',
  textMuted: '#94a3b8',
  primary: '#10b981',
  /** Text and icons drawn on top of `primary`. */
  onPrimary: '#04130d',
  accent: '#06b6d4',
  warning: '#f59e0b',
  danger: '#ef4444',
  /** Chart series, in fixed order; validated for color-blind separation on `surface`. */
  series1: '#338ced',
  series2: '#e76624',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
} as const;

export const typography = {
  title: { fontSize: 22, fontWeight: '800' },
  subtitle: { fontSize: 17, fontWeight: '700' },
  body: { fontSize: 16, fontWeight: '400' },
  caption: { fontSize: 13, fontWeight: '600' },
} as const satisfies Record<string, TextStyle>;

export const minTouchSize = 44;

export type ColorToken = keyof typeof colors;
export type TypographyVariant = keyof typeof typography;
