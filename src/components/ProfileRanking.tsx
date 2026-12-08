import { MaterialIcons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

import { useProfile } from '@/context/ProfileContext';
import { useRecycling } from '@/context/RecyclingContext';
import type { AppTheme } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function ProfileRanking() {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);
  const { avatar } = useProfile();
  const { streak, friends, isLoaded } = useRecycling();

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>¡Compite con tus amigos!</Text>
      <Text style={styles.title}>Ranking</Text>

      <View style={styles.list}>
        <View style={[styles.row, styles.currentUser]}>
          <View style={styles.medalContainer}>
            <MaterialIcons name="local-fire-department" size={32} color={theme.colors.text} />
          </View>
          <Image source={avatar} style={styles.avatar} resizeMode="cover" />
          <Text style={styles.name}>Tú</Text>
          <Text style={styles.weeks}>
            {isLoaded ? `${streak} ${streak === 1 ? 'semana' : 'semanas'}` : 'Cargando...'}
          </Text>
        </View>

        {isLoaded && friends.map(friend => (
          <View key={friend.id} style={styles.row}>
            <View style={styles.medalContainer}>
              <MaterialIcons name="person" size={32} color={theme.colors.text} />
            </View>
            <Text style={styles.name} numberOfLines={2}>{friend.name}</Text>
            <Text style={styles.weeks}>Sin datos de racha</Text>
          </View>
        ))}
      </View>

      <Text style={styles.emptyMessage}>
        {!isLoaded
          ? 'Cargando actividad...'
          : friends.length === 0
            ? 'Aún no tienes amigos registrados. Tu posición estará disponible cuando existan datos para comparar.'
            : 'Las posiciones estarán disponibles cuando existan datos de racha de tus amigos.'}
      </Text>
    </View>
  );
}

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    gap: theme.spacing.xs,
  },

  subtitle: {
    fontSize: theme.text.heading,
    fontWeight: '600',
    color: theme.colors.text,
  },

  title: {
    fontSize: theme.text.display,
    fontWeight: '900',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },

  list: {
    gap: theme.spacing.sm,
  },

  row: {
    height: 74,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing.sm + theme.spacing.xs,
    gap: theme.spacing.sm + theme.spacing.xs,
    elevation: 3,
    shadowColor: theme.colors.black,
    shadowOpacity: 0.18,
    shadowRadius: 3,
    shadowOffset: { width: 2, height: 3 },
  },

  currentUser: {
    backgroundColor: theme.colors.highlight,
    borderColor: theme.colors.primarySoft,
  },

  medalContainer: {
    width: 65,
    height: 65,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatar: {
    width: 60,
    height: 56.74,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.avatarBackground,
  },

  name: {
    flex: 1,
    fontSize: theme.text.small,
    color: theme.colors.text,
  },

  emptyMessage: {
    fontSize: theme.text.small,
    color: theme.colors.text,
    marginTop: theme.spacing.xs,
  },

  weeks: {
    fontSize: theme.text.caption,
    color: theme.colors.text,
  },
});
