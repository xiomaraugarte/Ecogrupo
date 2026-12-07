import { Image, StyleSheet, Text, View } from 'react-native';

import type { AppColors } from '@/constants/colors';
import { useProfile } from '@/context/ProfileContext';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function HomeProfileHeader() {
  const { profile, avatar } = useProfile();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>
        ¡Hola, {profile.firstName}!
      </Text>

      <Image
        source={avatar}
        style={styles.avatar}
        resizeMode="cover"
      />
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      minHeight: 76,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    greeting: {
      flex: 1,
      fontSize: 29,
      fontWeight: '900',
      fontStyle: 'italic',
      color: colors.homeText,
    },

    avatar: {
      width: 58,
      height: 58,
      borderRadius: 29,
      backgroundColor: colors.avatarBackground,
      marginLeft: 8,
    },
  });