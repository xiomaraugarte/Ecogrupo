
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import NotificationBridge from '@/components/NotificationBridge';
import { ProfileProvider } from '@/context/ProfileContext';
import { RecyclingProvider } from '@/context/RecyclingContext';
import { ShoppingProvider } from '@/context/ShoppingContext';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function RootLayout() {
  const { colors, isDark } = useAppTheme();

  return (
    <RecyclingProvider>
      <ShoppingProvider>
        <ProfileProvider>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          <NotificationBridge />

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
    </RecyclingProvider>
  );
}
