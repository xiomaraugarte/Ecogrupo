import type { AppColors } from "@/constants/colors";
import { useRecycling } from "@/context/RecyclingContext";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StreakSuccess() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const router = useRouter();
  const { streak: currentStreak } = useRecycling();
  const { streak } = useLocalSearchParams<{ streak?: string }>();
  const receivedStreak = Number(streak);
  const displayedStreak =
    Number.isSafeInteger(receivedStreak) && receivedStreak > 0
      ? receivedStreak
      : currentStreak;
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 65,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      if (router.canGoBack()) router.back();
      else router.replace("/(tabs)/Home");
    }, 3500);

    return () => clearTimeout(timer);
  }, [scale, opacity, router]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content} accessibilityLiveRegion="polite">
        <Animated.View
          style={{
            opacity,
            transform: [{ scale }],
          }}
        >
          <Image
            source={require("../../assets/images/rachi.png")}
            style={styles.character}
            resizeMode="contain"
            accessible={false}
          />
        </Animated.View>

        <Text style={styles.title}>¡Racha{"\n"}activada!</Text>

        <Text style={styles.description}>
          ¡Llevas {displayedStreak}{" "}
          {displayedStreak === 1 ? "semana" : "semanas"} de{"\n"}racha!
        </Text>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.card,
    },
    content: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 24,
      paddingBottom: 60,
    },
    character: {
      width: 230,
      height: 260,
      marginBottom: 16,
    },
    title: {
      fontSize: 32,
      fontWeight: "900",
      fontStyle: "italic",
      color: colors.strongText,
      textAlign: "center",
      lineHeight: 36,
      marginBottom: 20,
    },
    description: {
      fontSize: 21,
      fontWeight: "bold",
      color: colors.strongText,
      textAlign: "center",
      lineHeight: 25,
    },
  });
