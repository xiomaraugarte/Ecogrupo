import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";
import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  productName?: string;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function ShoppingQuantityControl({
  productName = "producto",
  quantity,
  onIncrease,
  onDecrease,
}: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  if (quantity === 0) {
    return (
      <Pressable
        onPress={onIncrease}
        style={styles.addOnly}
        accessibilityRole="button"
        accessibilityLabel={`Añadir ${productName} al carrito`}
      >
        <MaterialIcons
          name="add"
          size={53}
          color={colors.shoppingQuantityIcon}
        />
      </Pressable>
    );
  }

  return (
    <View style={styles.selector}>
      <Pressable
        onPress={onDecrease}
        style={styles.action}
        accessibilityRole="button"
        accessibilityLabel={
          quantity === 1
            ? `Eliminar ${productName} del carrito`
            : `Quitar una unidad de ${productName}`
        }
      >
        <MaterialIcons
          name={quantity === 1 ? "delete-outline" : "remove"}
          size={30}
          color={colors.shoppingQuantityIcon}
        />
      </Pressable>

      <Text style={styles.quantity}>{quantity} kg</Text>

      <Pressable
        onPress={onIncrease}
        style={styles.action}
        accessibilityRole="button"
        accessibilityLabel={`Añadir otra unidad de ${productName}`}
      >
        <MaterialIcons
          name="add"
          size={32}
          color={colors.shoppingQuantityIcon}
        />
      </Pressable>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    addOnly: {
      minWidth: 48,
      minHeight: 48,
      width: "100%",
      height: 80,
      alignItems: "center",
      justifyContent: "center",
    },
    selector: {
      width: "100%",
      minHeight: 64,
      backgroundColor: colors.shoppingQuantityBackground,
      borderRadius: 24,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 2,
    },
    action: {
      minWidth: 48,
      minHeight: 48,
      height: 52,
      alignItems: "center",
      justifyContent: "center",
    },
    quantity: {
      fontSize: 17,
      color: colors.shoppingText,
      fontWeight: "500",
    },
  });
