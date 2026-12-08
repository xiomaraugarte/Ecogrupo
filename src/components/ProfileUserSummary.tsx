import { Image, StyleSheet, Text, View } from 'react-native';

import { useProfile } from '@/context/ProfileContext';
import { useRecycling } from '@/context/RecyclingContext';
import type { AppTheme } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function ProfileUserSummary() {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);
  const { profile, avatar } = useProfile();
  const { points, friends, isLoaded } = useRecycling();

  return (
    <View style={styles.container}>
      <Image
        source={avatar}
        style={styles.avatar}
        resizeMode="cover"
      />

      <View style={styles.userInfo}>
        <Text style={styles.welcome}>Bienvenido</Text>

        <Text style={styles.name}>
          {profile.firstName}
        </Text>

        <Text style={styles.name}>
          {profile.lastName}
        </Text>

        <View style={styles.stats}>
          <Text style={styles.statText}>
            {isLoaded ? friends.length : '—'} {friends.length === 1 ? 'amigo' : 'amigos'}
          </Text>
          <Text style={styles.statText}>
            {isLoaded ? points : '—'} {points === 1 ? 'punto' : 'puntos'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    minHeight: 175,
  },

  avatar: {
    width: '46%',
    height: 166,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.avatarBackground,
  },

  userInfo: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  welcome: {
    fontSize: theme.text.title,
    color: theme.colors.text,
    textAlign: 'center',
  },

  name: {
    fontSize: theme.text.display,
    fontWeight: '900',
    lineHeight: 29,
    color: theme.colors.strongText,
    textAlign: 'center',
  },

  stats: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.md,
  },

  statText: {
    fontSize: theme.text.caption,
    fontWeight: '700',
    color: theme.colors.text,
  },
});
