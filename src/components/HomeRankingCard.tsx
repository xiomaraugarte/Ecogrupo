import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { AppTheme } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function HomeRankingCard() {
  const router = useRouter();
  const { theme, colors } = useAppTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Sigue subiendo en el ranking!
      </Text>

      <View style={styles.content}>
        <View style={styles.information}>
          <Text style={styles.description}>
            Te falta 1 semana para llegar
            {'\n'}al puesto #2.
          </Text>

          <View style={styles.progressBackground}>
            <View style={styles.progress} />
          </View>

          <Pressable
            style={styles.button}
            accessibilityRole="button"
            onPress={() =>
              router.navigate({
                pathname: '/(tabs)/profile',
                params: { section: 'ranking' },
              })
            }
          >
            <Text style={styles.buttonText}>
              Ver ranking
            </Text>
          </Pressable>
        </View>

        <MaterialIcons
          name="emoji-events"
          size={88}
          color={colors.rankingTrophy}
        />
      </View>
    </View>
  );
}

const createStyles = (theme: AppTheme) => {
  const { colors } = theme;

  return StyleSheet.create({
    container: {
      backgroundColor: colors.rankingCard,
      borderRadius: 24,
      padding: 20,
      gap: 6,
    },

    title: {
      fontSize: 19,
      fontWeight: 'bold',
      color: colors.rankingText,
    },

    content: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },

    information: {
      flex: 1,
      gap: 10,
    },

    description: {
      fontSize: 12,
      color: colors.homeText,
    },

    progressBackground: {
      height: 27,
      backgroundColor: colors.rankingProgressBackground,
      borderRadius: 20,
      overflow: 'hidden',
    },

    progress: {
      width: '85%',
      height: '100%',
      backgroundColor: colors.rankingProgress,
      borderRadius: 20,
    },

    button: {
      alignSelf: 'center',
      minHeight: theme.button.minHeight,
      backgroundColor: colors.buttonPrimary,
      borderRadius: theme.button.borderRadius,
      paddingVertical: theme.button.paddingVertical,
      paddingHorizontal: theme.button.paddingHorizontal,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 4,
    },

    buttonText: {
      color: colors.buttonPrimaryText,
      fontSize: theme.button.fontSize,
      fontWeight: theme.button.fontWeight,
      textAlign: 'center',
    },
  });
};