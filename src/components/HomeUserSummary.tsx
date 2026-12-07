import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import type { AppColors } from '@/constants/colors';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function HomeUserSummary() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.item}>
        <MaterialIcons
          name="local-fire-department"
          size={28}
          color={colors.homeStreak}
        />

        <Text style={styles.streak}>
          12 semanas de racha
        </Text>
      </View>

      <View style={styles.item}>
        <MaterialIcons
          name="recycling"
          size={28}
          color={colors.homePoints}
        />

        <Text style={styles.points}>
          30 puntos
        </Text>
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    item: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
    },

    streak: {
      color: colors.homeStreak,
      fontSize: 17,
    },

    points: {
      color: colors.homePoints,
      fontSize: 17,
    },
  });