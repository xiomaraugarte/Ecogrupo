import type { AppTheme } from "@/constants/theme";
import { useRecycling } from "@/context/RecyclingContext";
import { useShopping } from "@/context/ShoppingContext";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useRouter } from "expo-router";
import { useRef } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CartFooterProps {
  totalBs: number;
  totalPoints: number;
}

export default function CartFooter({ totalBs, totalPoints }: CartFooterProps) {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);
  const router = useRouter();
  const { points, isLoaded } = useRecycling();
  const { confirmOrder, isCheckingOut } = useShopping();
  const submittingRef = useRef(false);
  const insufficient = isLoaded && totalPoints > points;

  const handlePay = async () => {
    if (submittingRef.current || isCheckingOut) return;
    submittingRef.current = true;

    try {
      await confirmOrder();
      router.replace("/loading");
    } catch (error) {
      Alert.alert(
        "No se pudo confirmar el pedido",
        error instanceof Error ? error.message : "Inténtalo nuevamente.",
      );
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <View style={styles.footer}>
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalBsText}>{totalBs} Bs.</Text>
      </View>

      <Text style={styles.totalPointsText}>{totalPoints} Puntos</Text>

      <Text style={styles.balanceText}>
        {isLoaded ? `Saldo disponible: ${points} puntos` : "Cargando saldo..."}
      </Text>
      {insufficient && (
        <Text style={styles.errorText}>
          Te faltan {totalPoints - points} puntos para este canje.
        </Text>
      )}

      <TouchableOpacity
        style={[
          styles.payButton,
          (!isLoaded || isCheckingOut) && styles.disabledButton,
        ]}
        onPress={handlePay}
        disabled={!isLoaded || isCheckingOut}
        accessibilityState={{ disabled: !isLoaded || isCheckingOut }}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={
          isCheckingOut
            ? "Confirmando pedido"
            : `Pagar y canjear pedido por ${totalPoints} puntos y ${totalBs} bolivianos`
        }
      >
        <Text style={styles.payButtonText}>
          {isCheckingOut ? "Confirmando..." : "Pagar"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    footer: {
      paddingHorizontal: 20,
      paddingBottom: 20,
    },

    totalRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    totalLabel: {
      fontSize: 22,
      fontWeight: "bold",
      color: theme.colors.strongText,
    },

    totalBsText: {
      fontSize: 22,
      fontWeight: "bold",
      color: theme.colors.strongText,
    },

    totalPointsText: {
      fontSize: 22,
      fontWeight: "bold",
      color: theme.colors.strongText,
      textAlign: "right",
      marginTop: 4,
      marginBottom: 16,
    },

    balanceText: {
      color: theme.colors.text,
      fontSize: theme.text.small,
      textAlign: "right",
      marginBottom: 8,
    },
    errorText: {
      color: theme.colors.danger,
      fontSize: theme.text.small,
      marginBottom: 8,
      textAlign: "right",
    },
    disabledButton: {
      opacity: 0.6,
    },
    payButton: {
      backgroundColor: theme.colors.buttonPrimary,
      minWidth: 48,
      minHeight: Math.max(48, theme.button.minHeight),
      paddingVertical: theme.button.paddingVertical,
      paddingHorizontal: theme.button.paddingHorizontal,
      borderRadius: theme.button.borderRadius,
      alignItems: "center",
      justifyContent: "center",
    },

    payButtonText: {
      color: theme.colors.buttonPrimaryText,
      fontSize: theme.button.fontSize,
      fontWeight: theme.button.fontWeight,
    },
  });
