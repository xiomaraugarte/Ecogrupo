import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function HomeProductCard() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mira todo lo que puedes comprar!</Text>

      <View style={styles.content}>
        <View style={styles.imagePlaceholder}>
          <MaterialIcons name="eco" size={65} color={colors.homePoints} />
        </View>

        <View style={styles.details}>
          <Text style={styles.name}>Pimentón</Text>

          <Text style={styles.description}>Bolsa de 1kg</Text>

          <View style={styles.prices}>
            <Text style={styles.price}>35 Puntos</Text>

            <View style={styles.divider} />

            <Text style={styles.price}>Bs 14</Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.push("/(tabs)/shopping")}
            accessibilityRole="button"
            accessibilityLabel="Ver tienda de productos reciclables"
          >
            <Text style={styles.buttonText}>Ver tienda</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.homeProductCard,
      borderRadius: 24,
      padding: 16,
      gap: 10,
    },

    heading: {
      fontSize: 19,
      fontWeight: "bold",
      color: colors.homeText,
    },

    content: {
      flexDirection: "row",
      gap: 12,
    },

    imagePlaceholder: {
      flex: 1,
      minWidth: 0,
      minHeight: 110,
      backgroundColor: colors.homeProductImage,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
    },

    details: {
      flex: 1.25,
      minWidth: 0,
      justifyContent: "space-between",
      gap: 3,
    },

    name: {
      fontSize: 15,
      fontWeight: "bold",
      color: colors.homeText,
    },

    description: {
      fontSize: 12,
      color: colors.homeText,
    },

    prices: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 4,
    },

    price: {
      fontSize: 13,
      fontWeight: "bold",
      color: colors.homeText,
    },

    divider: {
      width: 1,
      height: 28,
      backgroundColor: colors.homeText,
    },

    button: {
      minWidth: 48,
      minHeight: 48,
      backgroundColor: colors.homeProductButton,
      borderRadius: 16,
      paddingVertical: 12,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 5,
    },

    buttonPressed: {
      opacity: 0.75,
    },

    buttonText: {
      color: colors.buttonPrimaryText,
      fontSize: 16,
      fontWeight: "bold",
    },
  });
