import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

import type { AppTheme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";

interface ButtonGProps {
  onPress?: () => void;
}

export default function ButtonG({ onPress }: ButtonGProps) {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);

  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.7}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Continuar con Google"
    >
      <Image
        source={require("../../assets/images/Google.jpg")}
        style={styles.img}
        resizeMode="contain"
        accessible={false}
      />

      <Text style={styles.buttonText}>Google</Text>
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
      backgroundColor: theme.colors.googleButtonBackground,
      borderColor: theme.colors.googleButtonBorder,
      borderWidth: 1,
      minWidth: 48,
      minHeight: Math.max(48, theme.button.minHeight),
      borderRadius: theme.button.borderRadius,
      paddingVertical: theme.button.paddingVertical,
      paddingHorizontal: theme.button.paddingHorizontal,
    },

    buttonText: {
      fontSize: theme.button.fontSize,
      fontWeight: theme.button.fontWeight,
      color: theme.colors.googleButtonText,
    },

    img: {
      width: 24,
      height: 24,
    },
  });
