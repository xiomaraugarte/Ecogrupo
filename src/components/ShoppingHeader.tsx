import type { AppColors } from '@/constants/colors';
import { useAppTheme } from '@/hooks/useAppTheme';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useRecycling } from '@/context/RecyclingContext';
import { useShopping } from '@/context/ShoppingContext';

export default function ShoppingHeader() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const router = useRouter();
  const { totalProducts } = useShopping();
  const { points, isLoaded } = useRecycling();

  const openCart = () => {
    if (totalProducts === 0) {
      Alert.alert(
        'Carrito vacío',
        'No tienes ningún producto añadido al carrito',
        [{ text: 'Aceptar' }]
      );

      return;
    }

    router.push('/cart');
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/Ecogrupo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.balance}>
        {isLoaded ? `Saldo disponible: ${points} puntos` : 'Cargando saldo...'}
      </Text>

      <View style={styles.titleRow}>
        <Text style={styles.title}>
          Todo lo que necesitas en{'\n'}un solo lugar
        </Text>

        <Pressable
          style={styles.cartButton}
          onPress={openCart}
          accessibilityRole="button"
          accessibilityLabel="Abrir carrito"
        >
          <MaterialIcons
            name="shopping-cart"
            size={33}
            color={colors.buttonPrimaryText}
          />
        </Pressable>
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
  container: {
    paddingTop: 14,
  },
  logo: {
    width: 240,
    height: 53,
    alignSelf: 'center',
    marginBottom: 28,
  },
  balance: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.homePoints,
    textAlign: 'center',
    marginBottom: 8,
  },
  titleRow: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontSize: 24,
    lineHeight: 29,
    fontWeight: '700',
    color: colors.shoppingTitle,
    textAlign: 'center',
    paddingRight: 5,
  },
  cartButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.buttonPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
    marginRight: 8,
  },
});
