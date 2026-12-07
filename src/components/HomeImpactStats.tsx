import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function HomeImpactStats() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  const mostrarError = () => {
    router.push("/error");
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.card,
          styles.userCard,
          pressed && styles.pressed,
        ]}
        onPress={mostrarError}
      >
        <Text style={styles.title}>
          Tu impacto sí
          {"\n"}cuenta
        </Text>

        <View style={styles.stat}>
          <MaterialIcons
            name="local-drink"
            size={32}
            color={colors.impactText}
          />

          <View style={styles.statText}>
            <Text style={styles.number}>24</Text>
            <Text style={styles.description}>
              Botellas
              {"\n"}recicladas
            </Text>
          </View>
        </View>

        <View style={styles.stat}>
          <MaterialIcons
            name="eco"
            size={32}
            color={colors.impactText}
          />

          <View style={styles.statText}>
            <Text style={styles.number}>0,50 kg</Text>
            <Text style={styles.description}>de CO2 evitados</Text>
          </View>
        </View>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.card,
          styles.groupCard,
          pressed && styles.pressed,
        ]}
        onPress={mostrarError}
      >
        <Text style={styles.title}>
          Impacto de
          {"\n"}Ecogrupo
        </Text>

        <View style={styles.stat}>
          <MaterialIcons
            name="local-drink"
            size={32}
            color={colors.impactText}
          />

          <View style={styles.statText}>
            <Text style={styles.number}>2.012,65</Text>
            <Text style={styles.description}>
              Botellas
              {"\n"}recicladas
            </Text>
          </View>
        </View>

        <View style={styles.stat}>
          <MaterialIcons
            name="eco"
            size={32}
            color={colors.impactText}
          />

          <View style={styles.statText}>
            <Text style={styles.number}>40,253 kg</Text>
            <Text style={styles.description}>de CO2 evitados</Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      gap: 14,
    },

    card: {
      flex: 1,
      minWidth: 0,
      borderRadius: 24,
      padding: 14,
      gap: 10,
    },

    userCard: {
      backgroundColor: colors.impactUserCard,
    },

    groupCard: {
      backgroundColor: colors.impactGroupCard,
    },

    pressed: {
      opacity: 0.7,
    },

    title: {
      color: colors.impactTitle,
      fontSize: 19,
      fontWeight: "bold",
      lineHeight: 20,
    },

    stat: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },

    statText: {
      flex: 1,
    },

    number: {
      fontSize: 15,
      color: colors.impactText,
    },

    description: {
      fontSize: 12,
      color: colors.impactText,
      lineHeight: 14,
    },
  });