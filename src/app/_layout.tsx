import { Stack } from 'expo-router';

import { ProfileProvider } from '@/context/ProfileContext';
import { ShoppingProvider } from '@/context/ShoppingContext';

export default function RootLayout() {
  return (
    <ShoppingProvider>
      <ProfileProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </ProfileProvider>
    </ShoppingProvider>
  );
}