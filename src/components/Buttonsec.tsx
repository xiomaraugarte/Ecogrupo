import { StyleSheet, Text, TouchableOpacity } from "react-native";

import type { AppTheme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";

type ButtonsecProps = {
  onPress: () => void;
};

export default function Buttonsec({ onPress }: ButtonsecProps) {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);

  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.7}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Iniciar sesión en EcoGrupo"
    >
      <Text style={styles.buttonText}>Iniciar sesión</Text>
    </TouchableOpacity>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    button: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 8,
      backgroundColor: theme.colors.buttonSecondary,
      minWidth: 48,
      minHeight: Math.max(48, theme.button.minHeight),
      borderRadius: theme.button.borderRadius,
      paddingVertical: theme.button.paddingVertical,
      paddingHorizontal: theme.button.paddingHorizontal,
    },

    buttonText: {
      fontSize: theme.button.fontSize,
      fontWeight: theme.button.fontWeight,
      color: theme.colors.buttonSecondaryText,
    },
  });
