import SuccessHeader from '@/components/SuccessHeader';
import SuccessInstructions from '@/components/SuccessIns';
import SuccessOrderSummary from '@/components/SuccessOrderSummary';
import SuccessQRCode from '@/components/SuccessQRCode';
import type { AppColors } from '@/constants/colors';
import { useAppTheme } from '@/hooks/useAppTheme';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';

export default function SuccessScreen() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <SuccessHeader />
        <SuccessOrderSummary />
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
  scrollContent: {
    paddingBottom: 20,
  },
});
