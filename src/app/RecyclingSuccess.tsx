import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Lemon_400Regular } from "@expo-google-fonts/lemon";
import { useFonts } from "expo-font";

import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function RecyclingSuccess() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const router = useRouter();
  const params = useLocalSearchParams<{
    points?: string;
    streak?: string;
    activatedWeek?: string;
  }>();
  const points = Number(params.points);
  const streak = Number(params.streak);
  const hasPoints = Number.isSafeInteger(points) && points > 0;
  const showStreak =
    hasPoints &&
    params.activatedWeek === "1" &&
    Number.isSafeInteger(streak) &&
    streak > 0;

  const [fontsLoaded, fontError] = useFonts({
    Lemon: Lemon_400Regular,
  });

  useEffect(() => {
    if (!fontsLoaded && !fontError) return;

    const timer = setTimeout(() => {
      if (showStreak) {
        router.replace({
          pathname: "/StreakSuccess",
          params: { streak: String(streak) },
        });
      } else if (router.canGoBack()) {
        router.back();
      } else {
        router.replace("/(tabs)/Home");
      }
    }, 3500);

    return () => clearTimeout(timer);
  }, [router, fontsLoaded, fontError, showStreak, streak]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content} accessibilityLiveRegion="polite">
        <Image
          source={require("../../assets/images/exito.png")}
          style={styles.illustration}
          resizeMode="contain"
          accessible={false}
        />

        <Text style={[styles.title, !fontsLoaded && { fontFamily: undefined }]}>
          ¡Reciclaje{" \n"}completado!
        </Text>

        <Text style={styles.points}>
          {hasPoints
            ? `¡Ganaste ${points} ${points === 1 ? "punto" : "puntos"}!`
            : "Consulta tu saldo en Inicio."}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    content: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 24,
    },

    illustration: {
      width: 200,
      height: 200,
      marginBottom: 20,
    },

    title: {
      fontFamily: "Lemon",
      fontSize: 32,
      color: colors.successText,
      textAlign: "center",
      lineHeight: 43,
      marginBottom: 20,
    },

    points: {
      fontFamily: "Times New Roman",
      fontSize: 25,
      color: colors.strongText,
      textAlign: "center",
    },
  });
