import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useProfile } from '@/context/ProfileContext';
import { theme } from '../constants/theme';
import EditProfileModal from './EditProfileModal';

export default function ProfileActions() {
  const [editVisible, setEditVisible] = useState(false);
  const { isLoaded } = useProfile();

  return (
    <>
      <View style={styles.container}>
        <Pressable
          style={[styles.button, styles.primaryButton]}
          onPress={() => setEditVisible(true)}
          disabled={!isLoaded}
          accessibilityRole="button"
        >
          <Text style={[styles.buttonText, styles.primaryText]}>
            Editar perfil
          </Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.secondaryButton]}
          accessibilityRole="button"
        >
          <Text style={[styles.buttonText, styles.secondaryText]}>
            Añadir amigos
          </Text>
        </Pressable>
      </View>

      <EditProfileModal
        visible={editVisible}
        onClose={() => setEditVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },

  button: {
    flex: 1,
    minHeight: theme.button.minHeight,
    borderRadius: theme.button.borderRadius,
    paddingVertical: theme.button.paddingVertical,
    paddingHorizontal: theme.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryButton: {
    backgroundColor: theme.colors.buttonPrimary,
  },

  secondaryButton: {
    backgroundColor: theme.colors.buttonSecondary,
  },

  buttonText: {
    fontSize: theme.button.fontSize,
    fontWeight: theme.button.fontWeight,
    textAlign: 'center',
  },

  primaryText: {
    color: theme.colors.buttonPrimaryText,
  },

  secondaryText: {
    color: theme.colors.buttonSecondaryText,
  },
});