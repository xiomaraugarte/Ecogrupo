import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import type { AppColors } from '@/constants/colors';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function HomeBottomNavigation() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.selected}>
        <MaterialIcons
          name="home"
          size={38}
          color={colors.homePoints}
        />
      </View>

      <View style={styles.item}>
        <MaterialIcons
          name="grass"
          size={38}
          color={colors.homeNavigationInactiveIcon}
        />
      </View>

      <View style={styles.item}>
        <MaterialIcons
          name="map"
          size={38}
          color={colors.homeNavigationInactiveIcon}
        />
      </View>

      <View style={styles.item}>
        <MaterialIcons
          name="person-outline"
          size={38}
          color={colors.homeNavigationInactiveIcon}
        />
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      minHeight: 78,
      backgroundColor: colors.homeNavigationBackground,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingHorizontal: 12,
    },

    item: {
      width: 48,
      height: 48,
      alignItems: 'center',
      justifyContent: 'center',
    },

    selected: {
      width: 48,
      height: 48,
      borderRadius: 14,
      backgroundColor: colors.navigationActive,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });