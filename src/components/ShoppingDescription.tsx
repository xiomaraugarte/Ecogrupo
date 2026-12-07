import type { AppColors } from '@/constants/colors';
import { useAppTheme } from '@/hooks/useAppTheme';
import { StyleSheet, Text, View } from 'react-native';

export default function ShoppingDescription() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Si te faltan puntos, no te preocupes!{'\n'}
        Puedes comprar lo que necesitas al mejor precio
      </Text>
    </View>
  );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
  container: {
    marginTop: 18,
    marginBottom: 26,
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    color: colors.shoppingIntroText,
    textAlign: 'center',
  },
});
