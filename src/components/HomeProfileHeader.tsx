import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { useProfile } from '@/context/ProfileContext';

export default function HomeProfileHeader() {
  const { profile, avatar } = useProfile();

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

const styles = StyleSheet.create({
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
    color: colors.black,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.avatarBackground,
    marginLeft: 8,
  },
});