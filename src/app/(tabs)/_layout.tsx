import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';

import { useAppTheme } from '@/hooks/useAppTheme';

export default function TabsLayout() {
  const { colors } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.navigationIcon,
        tabBarInactiveTintColor: colors.navigationIcon,
        tabBarStyle: {
          height: 78,
          backgroundColor: colors.navigationBackground,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          paddingTop: 12,
          paddingBottom: 12,
        },
        tabBarItemStyle: {
          height: 48,
          marginHorizontal: 8,
          borderRadius: 14,
          overflow: 'hidden',
        },
        tabBarActiveBackgroundColor: colors.navigationActive,
        tabBarIconStyle: {
          width: 32,
          height: 32,
          justifyContent: 'center',
          alignItems: 'center',
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => (
            <MaterialIcons
              name="home"
              size={35}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="index"
        options={{ href: null }}
      />

      <Tabs.Screen
        name="shopping"
        options={{
          title: 'Potted Plant',
          tabBarIcon: ({ color }) => (
            <MaterialIcons
              name="local-florist"
              size={35}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          tabBarIcon: ({ color }) => (
            <MaterialIcons
              name="map"
              size={35}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <MaterialIcons
              name="person"
              size={35}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}