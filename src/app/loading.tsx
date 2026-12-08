import type { AppColors } from '@/constants/colors';
import { useShopping } from '@/context/ShoppingContext';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Lemon_400Regular, useFonts } from "@expo-google-fonts/lemon";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Loading() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const router = useRouter();
  const { lastOrder } = useShopping();

  const [fontsLoaded] = useFonts({
    Lemon: Lemon_400Regular,
  });

  useEffect(() => {
    if (!lastOrder) {
      router.replace('/cart');
      return;
    }
    if (!fontsLoaded) return;

    const timer = setTimeout(() => {
      router.replace("/success");
    }, 3000);

    return () => clearTimeout(timer);
  }, [fontsLoaded, lastOrder, router]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator
        size="large"
        color={colors.primary}
        style={styles.spinner}
      />

      <Text style={styles.greeting}>Cargando...</Text>
    </View>
  );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  spinner: {
    marginBottom: 16,
  },
  greeting: {
    fontFamily: "Lemon",
    textAlign: "center",
    fontSize: 32,
    color: colors.text,
    marginBottom: 16,
  },
});
