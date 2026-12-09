import type { AppTheme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, View } from "react-native";

export default function ProfileHeader() {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/Ecogrupo.png")}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="Logo de Ecogrupo"
      />

      <Pressable
        style={styles.cartButton}
        onPress={() => router.push("/cart")}
        accessibilityRole="button"
        accessibilityLabel="Abrir carrito de compras"
      >
        <MaterialIcons
          name="shopping-cart"
          size={theme.icon.lg}
          color={theme.colors.buttonPrimaryText}
        />
      </Pressable>
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      height: theme.spacing.xxxl,
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
    },
    logo: {
      width: 230,
      height: 45,
    },
    cartButton: {
      position: "absolute",
      right: theme.spacing.xs,
      bottom: theme.spacing.xs,
      minWidth: 48,
      minHeight: 48,
      width: 55,
      height: 55,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.buttonPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
  });
