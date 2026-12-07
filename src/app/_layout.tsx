import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ProfileProvider } from '@/context/ProfileContext';
import { ShoppingProvider } from '@/context/ShoppingContext';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function RootLayout() {
  const { colors, isDark } = useAppTheme();

  return (
    <ShoppingProvider>
      <ProfileProvider>
        <StatusBar style={isDark ? 'light' : 'dark'} />

        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: colors.background,
            },
          }}
        />
      </ProfileProvider>
    </ShoppingProvider>
  );
}