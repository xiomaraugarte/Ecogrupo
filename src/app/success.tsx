import SuccessHeader from '@/components/SuccessHeader';
import SuccessInstructions from '@/components/SuccessIns';
import SuccessOrderSummary from '@/components/SuccessOrderSummary';
import SuccessQRCode from '@/components/SuccessQRCode';
import type { AppColors } from '@/constants/colors';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useShopping } from '@/context/ShoppingContext';
import { Redirect } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';

export default function SuccessScreen() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const { lastOrder } = useShopping();

  if (!lastOrder) return <Redirect href="/cart" />;
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <SuccessHeader />
        <SuccessOrderSummary items={lastOrder.items} />
        <Text style={styles.orderTotal}>
          Total: {lastOrder.totalPrice} Bs. + {lastOrder.totalPoints} puntos
        </Text>
        <SuccessInstructions />
        <SuccessQRCode />
        {/* COMPONENTS: add each one right above this line */}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginHorizontal: 20,
    marginTop: 12,
    textAlign: 'right',
  },
  scrollContent: {
    paddingBottom: 20,
  },
});
