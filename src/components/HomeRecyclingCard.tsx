import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors } from '@/constants/colors';
import { theme } from '@/constants/theme';

import RecyclingCodeModal from './RecyclingCodeModal';
import RecyclingPointsModal from './RecyclingPointsModal';

export default function HomeRecyclingCard() {
  const router = useRouter();

  const [codeModalVisible, setCodeModalVisible] = useState(false);
  const [pointsModalVisible, setPointsModalVisible] = useState(false);

  const handleAccept = () => {
    setCodeModalVisible(false);
    router.push('/RecyclingSuccess');
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.top}>
          <MaterialIcons
            name="recycling"
            size={70}
            color={colors.white}
          />

          <View style={styles.textContainer}>
            <Text style={styles.title}>
              ¿Tienes algo para reciclar?
            </Text>

            <Text style={styles.description}>
              Registra tu reciclaje y sigue
              {'\n'}sumando puntos
            </Text>
          </View>
        </View>

        <View style={styles.buttons}>
          <Pressable
            style={styles.button}
            onPress={() => setCodeModalVisible(true)}
            accessibilityRole="button"
            accessibilityLabel="Registrar reciclaje"
          >
            <Text style={styles.buttonText}>
              Registrar
            </Text>
          </Pressable>

          <Pressable
            style={styles.button}
            onPress={() => setPointsModalVisible(true)}
            accessibilityRole="button"
            accessibilityLabel="Consultar cuántos puntos puedo ganar"
          >
            <Text style={styles.buttonText}>
              Ver puntos
            </Text>
          </Pressable>
        </View>
      </View>

      <RecyclingCodeModal
        visible={codeModalVisible}
        onClose={() => setCodeModalVisible(false)}
        onAccept={handleAccept}
      />

      <RecyclingPointsModal
        visible={pointsModalVisible}
        onClose={() => setPointsModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.recyclingCard,
    borderRadius: 24,
    padding: 20,
    gap: 14,
  },

  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    color: colors.white,
    fontSize: 19,
    fontWeight: 'bold',
  },

  description: {
    color: colors.white,
    fontSize: 14,
  },

  buttons: {
    flexDirection: 'row',
    gap: 10,
  },

  button: {
    flex: 1,
    minHeight: theme.button.minHeight,
    backgroundColor: colors.buttonSecondary,
    borderRadius: theme.button.borderRadius,
    paddingHorizontal: 8,
    paddingVertical: theme.button.paddingVertical,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: colors.buttonSecondaryText,
    textAlign: 'center',
    fontSize: theme.button.fontSize,
    fontWeight: theme.button.fontWeight,
  },
});