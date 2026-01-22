// Color constants shared between web and mobile
export const Colors = {
  // Brand colors
  beige: '#f5f1ed',
  sage: {
    DEFAULT: '#7fa876',
    light: '#a8b5a0',
    dark: '#5d8454',
  },
  offWhite: '#fafaf8',
  black: '#1a1a1a',
  
  // Grays
  gray: {
    light: '#e5e5e5',
    medium: '#9ca3af',
    dark: '#6b7280',
  },
  
  // Semantic colors
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  
  // White
  white: '#ffffff',
} as const

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
} as const

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const

export const FontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
} as const

export const FontWeights = {
  light: '300',
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const
