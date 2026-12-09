import type { AppTheme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useShopping } from "@/context/ShoppingContext";

interface Props {
  onViewCart?: () => void;
}

export default function SustainableCartSummary({ onViewCart }: Props) {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { totalPrice, totalProducts, totalPoints } = useShopping();

  if (totalProducts === 0) return null;

  const handleOpenCart = () => {
    if (onViewCart) {
      onViewCart();
      return;
    }

    router.push("/cart");
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: Math.max(insets.bottom, 16),
        },
      ]}
    >
      <View style={styles.summary}>
        <Text style={styles.points}>{totalPoints} puntos</Text>

        <Text style={styles.detail}>{totalPrice} bs</Text>

        <Text style={styles.detail}>
          {totalProducts} {totalProducts === 1 ? "producto" : "productos"}
        </Text>
      </View>

      <Pressable
        onPress={handleOpenCart}
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.85 }]}
        accessibilityRole="button"
        accessibilityLabel={`Ver carrito con ${totalProducts} ${totalProducts === 1 ? "producto" : "productos"}`}
      >
        <Text style={styles.buttonText}>Ver carrito</Text>
      </Pressable>
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.card,
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 22,
      paddingTop: 18,
      gap: 18,
    },

    summary: {
      flex: 1,
    },

    points: {
      fontSize: 22,
      fontWeight: "700",
      color: theme.colors.strongText,
      marginBottom: 2,
    },

    detail: {
      fontSize: 18,
      lineHeight: 23,
      color: theme.colors.shoppingText,
    },

    button: {
      flex: 1.5,
      minWidth: 48,
      height: 56,
      borderRadius: theme.button.borderRadius,
      backgroundColor: theme.colors.buttonPrimary,
      alignItems: "center",
      justifyContent: "center",
      minHeight: Math.max(48, theme.button.minHeight),
    },

    buttonText: {
      color: theme.colors.buttonPrimaryText,
      fontSize: theme.button.fontSize,
      fontWeight: theme.button.fontWeight,
    },
  });
