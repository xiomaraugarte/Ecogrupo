import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";

import { useAppTheme } from "@/hooks/useAppTheme";

export default function TabsLayout() {
  const { colors } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.primary,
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
          minWidth: 48,
          minHeight: 48,
          height: 52,
          marginHorizontal: 8,
          borderRadius: 14,
          overflow: "hidden",
        },
        tabBarActiveBackgroundColor: colors.navigationActive,
        tabBarIconStyle: {
          width: 40,
          height: 40,
          justifyContent: "center",
          alignItems: "center",
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        options={{
          title: "Inicio",
          tabBarAccessibilityLabel: "Pestaña Inicio",
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.iconWrapper}>
              <MaterialIcons
                name="home"
                size={focused ? 34 : 30}
                color={color}
              />
              {focused && (
                <View style={[styles.activeDot, { backgroundColor: color }]} />
              )}
            </View>
          ),
        }}
      />

      <Tabs.Screen name="index" options={{ href: null }} />

      <Tabs.Screen
        name="shopping"
        options={{
          title: "Tienda",
          tabBarAccessibilityLabel: "Pestaña Tienda",
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.iconWrapper}>
              <MaterialIcons
                name="local-florist"
                size={focused ? 34 : 30}
                color={color}
              />
              {focused && (
                <View style={[styles.activeDot, { backgroundColor: color }]} />
              )}
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="map"
        options={{
          title: "Mapa",
          tabBarAccessibilityLabel: "Pestaña Mapa",
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.iconWrapper}>
              <MaterialIcons
                name="map"
                size={focused ? 34 : 30}
                color={color}
              />
              {focused && (
                <View style={[styles.activeDot, { backgroundColor: color }]} />
              )}
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarAccessibilityLabel: "Pestaña Perfil",
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.iconWrapper}>
              <MaterialIcons
                name="person"
                size={focused ? 34 : 30}
                color={color}
              />
              {focused && (
                <View style={[styles.activeDot, { backgroundColor: color }]} />
              )}
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconWrapper: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  activeDot: {
    width: 16,
    height: 3,
    borderRadius: 2,
  },
});
