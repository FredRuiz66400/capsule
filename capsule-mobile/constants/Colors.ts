/**
 * Design System - Colors
 * Migrated from Tailwind config to match the web app exactly
 */

export const Colors = {
  // Primary palette
  beige: '#F5F1ED',
  sage: {
    DEFAULT: '#7FA876',
    light: '#A8B5A0',
    dark: '#5D8454',
  },
  offWhite: '#FAFAF8',
  
  // Neutrals
  gray: {
    light: '#E8E6E3',
    medium: '#9B9895',
    dark: '#5A5856',
  },
  
  black: '#1A1A1A',
  white: '#FFFFFF',
} as const;

/**
 * Shadow presets for iOS and Android
 * Matches the web app's shadow system
 */
export const Shadows = {
  sm: {
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  md: {
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  xl: {
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.16,
    shadowRadius: 48,
    elevation: 16,
  },
} as const;

/**
 * Border radius values
 */
export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

/**
 * Spacing scale
 */
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;
