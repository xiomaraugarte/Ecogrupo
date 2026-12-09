import type { AppTheme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SuccessInstructions() {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.instructionText}>
        Pasa a tu punto de acopio más cercano a recoger tus productos y paga con
        tu método de pago favorito al recoger!
      </Text>

      <TouchableOpacity
        style={styles.mapButton}
        onPress={() => router.push("/map")}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Ver mapa de puntos de acopio"
      >
        <Text style={styles.mapButtonText}>Ver mapa</Text>
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (theme: AppTheme) => {
  const { colors } = theme;
  return StyleSheet.create({
    container: {
      alignItems: "center",
      paddingHorizontal: 24,
      marginTop: 20,
    },
    instructionText: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.strongText,
      textAlign: "center",
      lineHeight: 24,
      marginBottom: 16,
    },
    mapButton: {
      backgroundColor: theme.colors.buttonPrimary,
      minWidth: 48,
      paddingVertical: 12,
      paddingHorizontal: 36,
      borderRadius: theme.button.borderRadius,
      minHeight: Math.max(48, theme.button.minHeight),
      alignItems: "center",
      justifyContent: "center",
    },
    mapButtonText: {
      color: theme.colors.buttonPrimaryText,
      fontSize: theme.button.fontSize,
      fontWeight: theme.button.fontWeight,
    },
  });
};
