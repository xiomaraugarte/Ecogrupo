import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";
import { completeOnboarding } from "@/storage/data";
import { Lemon_400Regular, useFonts } from "@expo-google-fonts/lemon";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

type Slide = {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const SLIDES: Slide[] = [
  {
    id: "1",
    title: "1. Lleva tu reciclaje",
    description:
      "Separa tus materiales reciclables y llévalos a tu punto de acopio EcoGrupo más cercano.",
    icon: "leaf-outline",
  },
  {
    id: "2",
    title: "2. Ingresa tu código",
    description:
      "Al entregar tus residuos, recibirás un código único. Ingrésalo en la app para validar tu reciclaje.",
    icon: "qr-code-outline",
  },
  {
    id: "3",
    title: "3. Gana y canjea puntos",
    description:
      "Acumula EcoPuntos con cada entrega y canjéalos por productos sostenibles y beneficios.",
    icon: "gift-outline",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const flatListRef = useRef<FlatList<Slide>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [fontsLoaded] = useFonts({
    Lemon_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleFinish = async () => {
    await completeOnboarding();
    router.replace("/Login");
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      handleFinish();
    }
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const isLastSlide = currentIndex === SLIDES.length - 1;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={handleFinish}
          style={styles.skipButton}
          accessibilityRole="button"
          accessibilityLabel="Saltar introducción"
        >
          <Text style={styles.skipText}>Saltar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <View style={styles.iconCircle}>
              <Ionicons name={item.icon} size={72} color={colors.primary} />
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentIndex === index && styles.dotActive]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          accessibilityRole="button"
          accessibilityLabel={
            isLastSlide ? "Comenzar a usar EcoGrupo" : "Siguiente pantalla"
          }
        >
          <Text style={styles.nextButtonText}>
            {isLastSlide ? "Comenzar" : "Siguiente"}
          </Text>
        </TouchableOpacity>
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
    header: {
      alignItems: "flex-end",
      paddingHorizontal: 24,
      paddingTop: 16,
    },
    skipButton: {
      minWidth: 48,
      minHeight: 48,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 12,
    },
    skipText: {
      fontSize: 16,
      color: colors.textMuted,
      fontWeight: "600",
    },
    slide: {
      width,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 32,
    },
    iconCircle: {
      width: 150,
      height: 150,
      borderRadius: 999,
      backgroundColor: colors.highlight,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 32,
    },
    title: {
      fontFamily: "Lemon_400Regular",
      fontSize: 24,
      color: colors.primary,
      textAlign: "center",
      marginBottom: 16,
    },
    description: {
      fontSize: 16,
      color: colors.text,
      textAlign: "center",
      lineHeight: 24,
    },
    footer: {
      paddingHorizontal: 24,
      paddingBottom: 32,
      gap: 24,
    },
    pagination: {
      flexDirection: "row",
      justifyContent: "center",
      gap: 8,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 999,
      backgroundColor: colors.onboardingInactive,
    },
    dotActive: {
      width: 24,
      backgroundColor: colors.primary,
    },
    nextButton: {
      minWidth: 48,
      minHeight: 48,
      backgroundColor: colors.buttonPrimary,
      paddingVertical: 16,
      borderRadius: 26,
      alignItems: "center",
      justifyContent: "center",
    },
    nextButtonText: {
      color: colors.buttonPrimaryText,
      fontSize: 18,
      fontWeight: "700",
    },
  });
