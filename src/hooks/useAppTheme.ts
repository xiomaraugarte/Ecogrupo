import { useColorScheme } from 'react-native';

import { darkTheme, lightTheme } from '@/constants/theme';

export function useAppTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const theme = isDark ? darkTheme : lightTheme;

  return {
    theme,
    colors: theme.colors,
    isDark,
  };
}