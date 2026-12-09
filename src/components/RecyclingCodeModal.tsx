import type { AppTheme } from "@/constants/theme";
import { useRecycling } from "@/context/RecyclingContext";
import { useAppTheme } from "@/hooks/useAppTheme";
import { MaterialIcons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import {
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type RecyclingState = ReturnType<typeof useRecycling>;
export type RecyclingResult = Awaited<
  ReturnType<RecyclingState["registerRecycling"]>
>;

type Props = {
  visible: boolean;
  onClose: () => void;
  onAccept: (result: RecyclingResult) => void;
};

export default function RecyclingCodeModal({
  visible,
  onClose,
  onAccept,
}: Props) {
  const { theme, colors, isDark } = useAppTheme();
  const styles = createStyles(theme, isDark);
  const { registerRecycling, isLoaded } = useRecycling();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  const handleAccept = async () => {
    if (submittingRef.current) return;
    if (!code.trim()) {
      setError("Introduce un código de reciclaje.");
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setError("");
    let result: RecyclingResult;

    try {
      result = await registerRecycling(code);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudo registrar el reciclaje.",
      );
      return;
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }

    Keyboard.dismiss();
    setCode("");
    onAccept(result);
  };

  const handleClose = () => {
    if (submittingRef.current) return;
    Keyboard.dismiss();
    setCode("");
    setError("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Pressable
            style={styles.closeButton}
            onPress={handleClose}
            accessibilityLabel="Cerrar ventana de registro"
            accessibilityRole="button"
            disabled={isSubmitting}
          >
            <MaterialIcons name="close" size={32} color={colors.text} />
          </Pressable>

          <Text style={styles.title}>Registrar el código</Text>

          <Text style={styles.description}>
            Introduzca el código que sale en la
            {"\n"}maquina abajo
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Ej.: ECO-25-ABC123"
            placeholderTextColor={colors.textMuted}
            keyboardAppearance={isDark ? "dark" : "light"}
            value={code}
            onChangeText={(value) => {
              setCode(value);
              setError("");
            }}
            autoCapitalize="characters"
            autoCorrect={false}
            editable={!isSubmitting}
            accessibilityLabel="Código de reciclaje"
            accessibilityHint="Escribe el código mostrado en la máquina recicladora"
          />

          {!!error && (
            <Text style={styles.error} accessibilityLiveRegion="polite">
              {error}
            </Text>
          )}

          {!isLoaded && (
            <Text style={styles.error} accessibilityLiveRegion="polite">
              Los datos de reciclaje aún no están disponibles.
            </Text>
          )}

          <Pressable
            style={[
              styles.acceptButton,
              (isSubmitting || !isLoaded) && styles.disabled,
            ]}
            onPress={handleAccept}
            disabled={isSubmitting || !isLoaded}
            accessibilityRole="button"
            accessibilityLabel={
              isSubmitting
                ? "Guardando reciclaje"
                : "Aceptar y registrar código"
            }
          >
            <Text style={styles.acceptText}>
              {isSubmitting ? "Guardando..." : "Aceptar"}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const createStyles = (theme: AppTheme, isDark: boolean) => {
  const { colors } = theme;
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: colors.recyclingOverlay,
      justifyContent: "center",
      paddingHorizontal: 18,
    },
    modal: {
      backgroundColor: colors.recyclingModalBackground,
      borderWidth: 1,
      borderColor: isDark ? colors.primarySoft : colors.border,
      borderRadius: 18,
      paddingHorizontal: 32,
      paddingTop: 54,
      paddingBottom: 44,
      minHeight: 370,
    },
    closeButton: {
      position: "absolute",
      right: 10,
      top: 10,
      minWidth: 48,
      minHeight: 48,
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1,
    },
    title: {
      fontSize: 24,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 16,
    },
    description: {
      fontSize: 19,
      lineHeight: 25,
      color: colors.text,
      marginBottom: 20,
    },
    input: {
      height: 58,
      borderWidth: 1,
      borderColor: isDark ? colors.primarySoft : colors.border,
      borderRadius: 16,
      paddingHorizontal: 14,
      fontSize: 16,
      color: colors.text,
    },
    error: {
      color: colors.danger,
      fontSize: 14,
      marginTop: 8,
    },
    disabled: {
      opacity: 0.6,
    },
    acceptButton: {
      backgroundColor: theme.colors.buttonPrimary,
      borderRadius: theme.button.borderRadius,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 34,
      alignSelf: "center",
      minWidth: 48,
      width: "55%",
      minHeight: Math.max(48, theme.button.minHeight),
    },
    acceptText: {
      fontSize: theme.button.fontSize,
      fontWeight: theme.button.fontWeight,
      color: theme.colors.buttonPrimaryText,
    },
  });
};
