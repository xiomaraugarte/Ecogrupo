import { darkColors, lightColors } from './colors';

const baseTheme = {
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 90,
    xxxl: 100,
  },

  radius: {
    sm: 16,
    md: 26,
    lg: 32,
    full: 999,
  },

  text: {
    display: 32,
    title: 24,
    subtitle: 20,
    heading: 18,
    body: 16,
    small: 14,
    caption: 12,
  },

  icon: {
    sm: 20,
    md: 24,
    lg: 34,
    xl: 38,
  },

  button: {
    minHeight: 48,
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: '600' as const,
  },
};

export const lightTheme = {
  ...baseTheme,
  colors: lightColors,
};

export const darkTheme = {
  ...baseTheme,
  colors: darkColors,
};

export type AppTheme = typeof lightTheme;
