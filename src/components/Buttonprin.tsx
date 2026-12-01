import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { theme } from '../constants/theme';

type ButtonprinProps = {
  onPress?: () => void;
};

export default function Buttonprin({ onPress }: ButtonprinProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.7}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Text style={styles.buttonText}>Registrarse</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: theme.colors.buttonPrimary,
    minHeight: theme.button.minHeight,
    borderRadius: theme.button.borderRadius,
    paddingVertical: theme.button.paddingVertical,
    paddingHorizontal: theme.button.paddingHorizontal,
  },

  buttonText: {
    fontSize: theme.button.fontSize,
    fontWeight: theme.button.fontWeight,
    color: theme.colors.buttonPrimaryText,
  },
});