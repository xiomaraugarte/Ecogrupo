import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";
import { MaterialIcons } from "@expo/vector-icons";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  points: number;
  quantity: number;
  image: any;
}

interface CartItemListProps {
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onQuantityChange: (id: string, delta: number) => void;
}

export default function CartItemList({
  items,
  onRemoveItem,
  onQuantityChange,
}: CartItemListProps) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  return (
    <ScrollView contentContainerStyle={styles.listContent}>
      {items.map((item) => (
        <View key={item.id} style={styles.itemCard}>
          <Image
            source={item.image}
            style={styles.itemImage}
            accessibilityLabel={`Imagen de ${item.name}`}
          />

          <View style={styles.itemDetails}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemPrice}>{item.price} Bs.</Text>
            <Text style={styles.itemPoints}>{item.points} Puntos</Text>
          </View>

          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => onRemoveItem(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`Eliminar ${item.name} del carrito`}
            >
              <MaterialIcons
                name="delete-outline"
                size={26}
                color={colors.strongText}
              />
            </TouchableOpacity>

            <Text style={styles.quantityText}>{item.quantity}</Text>

            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => onQuantityChange(item.id, 1)}
              accessibilityRole="button"
              accessibilityLabel={`Añadir otra unidad de ${item.name}`}
            >
              <MaterialIcons name="add" size={26} color={colors.strongText} />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    listContent: {
      paddingHorizontal: 20,
      gap: 16,
      paddingBottom: 20,
    },
    itemCard: {
      flexDirection: "row",
      alignItems: "center",
    },
    itemImage: {
      width: 80,
      height: 80,
      borderRadius: 16,
    },
    itemDetails: {
      flex: 1,
      marginLeft: 16,
    },
    itemName: {
      fontSize: 18,
      color: colors.text,
      marginBottom: 2,
    },
    itemPrice: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.strongText,
    },
    itemPoints: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.strongText,
    },
    quantityContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.controlBackground,
      paddingVertical: 4,
      paddingHorizontal: 6,
      borderRadius: 20,
      gap: 6,
    },
    iconButton: {
      minWidth: 48,
      minHeight: 48,
      alignItems: "center",
      justifyContent: "center",
    },
    quantityText: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.strongText,
    },
  });
