import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function SustainableCategories() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Categoría Canasta familiar"
        accessibilityState={{ selected: false }}
      >
        <Text style={styles.text}>Canasta{"\n"}familiar</Text>
      </Pressable>

      <View
        style={[styles.button, styles.selected]}
        accessibilityRole="button"
        accessibilityLabel="Categoría Hogar sostenible"
        accessibilityState={{ selected: true }}
      >
        <Text style={styles.text}>Hogar{"\n"}sostenible</Text>
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 16,
      marginTop: 18,
    },

    button: {
      minWidth: 48,
      minHeight: 48,
      width: 96,
      height: 52,
      borderWidth: 1,
      borderColor: colors.sustainableBorder,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.transparent,
    },

    selected: {
      backgroundColor: colors.sustainableSelected,
      borderWidth: 3,
    },

    text: {
      fontSize: 16,
      lineHeight: 18,
      textAlign: "center",
      color: colors.text,
    },
  });
