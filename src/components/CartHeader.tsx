import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Image,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function CartHeader() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require("../../assets/images/Ecogrupo.png")}
          style={styles.logoImage}
          resizeMode="contain"
          accessibilityLabel="Logo de Ecogrupo"
        />
      </View>

      <View style={styles.bottomRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Volver a la tienda"
        >
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>

        <Text style={styles.screenTitle}>Carrito</Text>

        <View style={styles.rightSpacer} />
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      width: "100%",
      paddingHorizontal: 20,
      paddingTop:
        Platform.OS === "android" ? (StatusBar.currentHeight || 24) + 10 : 50,
      paddingBottom: 10,
      backgroundColor: colors.background,
    },
    logoContainer: {
      width: "100%",
      alignItems: "center",
      marginBottom: 10,
    },
    logoImage: {
      width: "100%",
      height: 60,
    },
    bottomRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    backButton: {
      minWidth: 48,
      minHeight: 48,
      width: 48,
      height: 48,
      borderRadius: 24,
      borderWidth: 2,
      borderColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
    },
    screenTitle: {
      fontSize: 26,
      fontWeight: "bold",
      color: colors.strongText,
      textAlign: "center",
    },
    rightSpacer: {
      width: 48,
    },
  });
