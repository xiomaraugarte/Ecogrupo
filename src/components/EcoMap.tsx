import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import type { AppColors } from "@/constants/colors";
import { Place, PLACES } from "@/constants/places";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function EcoMap() {
  const { colors, isDark } = useAppTheme();
  const styles = createStyles(colors, isDark);

  const [selected, setSelected] = useState<Place | null>(null);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/Mapa.png")}
        style={styles.map}
        resizeMode="cover"
        accessibilityLabel="Mapa de puntos de reciclaje"
      />

      {PLACES.map((place) => (
        <TouchableOpacity
          key={place.id}
          style={[
            styles.markerContainer,
            {
              left: `${place.xPercent}%`,
              top: `${place.yPercent}%`,
            },
          ]}
          onPress={() => setSelected(place)}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={`Punto de reciclaje ${place.name}, a ${place.distance}`}
        >
          <MaterialIcons name="recycling" size={36} color={colors.primary} />
        </TouchableOpacity>
      ))}

      {selected && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.headerLeft}>
              <MaterialIcons
                name="recycling"
                size={32}
                color={colors.primarySoft}
              />

              <Text style={styles.cardTitle}>{selected.name}</Text>
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelected(null)}
              accessibilityRole="button"
              accessibilityLabel="Cerrar información del punto de reciclaje"
            >
              <MaterialIcons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          <Text style={styles.addressText}>{selected.address}</Text>

          <Text style={styles.distanceText}>{selected.distance}</Text>

          <View style={styles.materialsContainer}>
            <Text style={styles.materialsTitle}>Materiales aceptados</Text>

            <Text style={styles.materialsText}>{selected.materials}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const createStyles = (colors: AppColors, isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      position: "relative",
      backgroundColor: colors.background,
    },

    map: {
      width: "100%",
      height: "100%",
      opacity: isDark ? 0.8 : 1,
    },

    markerContainer: {
      position: "absolute",
      minWidth: 48,
      minHeight: 48,
      alignItems: "center",
      justifyContent: "center",
      transform: [{ translateX: -24 }, { translateY: -24 }],
      backgroundColor: isDark ? colors.background : colors.transparent,
      borderRadius: 24,
      zIndex: 2,
    },

    card: {
      position: "absolute",
      left: 20,
      right: 20,
      bottom: 30,
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 20,
      borderWidth: 1.5,
      borderColor: colors.highlight,
      alignItems: "center",
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 6,
      zIndex: 10,
    },

    cardHeader: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },

    headerLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      flex: 1,
    },

    closeButton: {
      minWidth: 48,
      minHeight: 48,
      alignItems: "center",
      justifyContent: "center",
    },

    cardTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: colors.strongText,
      flex: 1,
    },

    addressText: {
      fontSize: 16,
      color: colors.text,
      textAlign: "center",
      lineHeight: 22,
      marginBottom: 12,
    },

    distanceText: {
      fontSize: 15,
      color: colors.text,
      textAlign: "center",
      marginBottom: 16,
    },

    materialsContainer: {
      alignItems: "center",
    },

    materialsTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.strongText,
      marginBottom: 2,
    },

    materialsText: {
      fontSize: 14,
      color: colors.text,
      textAlign: "center",
    },
  });
