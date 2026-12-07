import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Lemon_400Regular } from "@expo-google-fonts/lemon";
import { useFonts } from "expo-font";

import type { AppColors } from '@/constants/colors';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function RecyclingSuccess() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    Lemon: Lemon_400Regular,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      router.back();
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require("../../assets/images/exito.png")}
          style={styles.illustration}
          resizeMode="contain"
        />

        <Text style={styles.title}>¡Reciclaje{" \n"}completado!</Text>

        <Text style={styles.points}>¡Ganó 25 puntos!</Text>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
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
