import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { theme } from '../constants/theme';

type ButtonsecProps = {
  onPress: () => void;
};

export default function Buttonsec({ onPress }: ButtonsecProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.7}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Text style={styles.buttonText}>Iniciar sesión</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: theme.colors.buttonSecondary,
    minHeight: theme.button.minHeight,
    borderRadius: theme.button.borderRadius,
    paddingVertical: theme.button.paddingVertical,
    paddingHorizontal: theme.button.paddingHorizontal,
  },

  buttonText: {
    fontSize: theme.button.fontSize,
    fontWeight: theme.button.fontWeight,
    color: theme.colors.buttonSecondaryText,
  },
});