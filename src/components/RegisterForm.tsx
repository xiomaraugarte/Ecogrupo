import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";
import { StyleSheet, Text, TextInput, View } from "react-native";

type RegisterFormProps = {
  nombre: string;
  setNombre: (value: string) => void;
  pais: string;
  setPais: (value: string) => void;
  correo: string;
  setCorreo: (value: string) => void;
  contrasena: string;
  setContrasena: (value: string) => void;
};

export default function RegisterForm({
  nombre,
  setNombre,
  pais,
  setPais,
  correo,
  setCorreo,
  contrasena,
  setContrasena,
}: RegisterFormProps) {
  const { colors, isDark } = useAppTheme();
  const styles = createStyles(colors, isDark);
  const nombreValido = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/.test(nombre.trim());
  const contrasenaValida = contrasena.length >= 8;

  return (
    <View style={styles.container}>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          placeholder="nombre"
          placeholderTextColor={colors.textMuted}
          keyboardAppearance={isDark ? "dark" : "light"}
          autoCapitalize="words"
          value={nombre}
          onChangeText={setNombre}
          accessibilityLabel="Nombre completo"
        />
        {nombre.length > 0 && !nombreValido && (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            El nombre debe tener mínimo 3 letras.
          </Text>
        )}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>País</Text>
        <TextInput
          style={styles.input}
          placeholder="pais"
          placeholderTextColor={colors.textMuted}
          keyboardAppearance={isDark ? "dark" : "light"}
          autoCapitalize="none"
          value={pais}
          onChangeText={setPais}
          accessibilityLabel="País"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Correo Electrónico</Text>
        <TextInput
          style={styles.input}
          placeholder="ejemplo@gmail.com"
          placeholderTextColor={colors.textMuted}
          keyboardAppearance={isDark ? "dark" : "light"}
          keyboardType="email-address"
          autoCapitalize="none"
          value={correo}
          onChangeText={setCorreo}
          accessibilityLabel="Correo electrónico"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="****************"
          placeholderTextColor={colors.textMuted}
          keyboardAppearance={isDark ? "dark" : "light"}
          secureTextEntry
          value={contrasena}
          onChangeText={setContrasena}
          accessibilityLabel="Contraseña"
        />
        {contrasena.length > 0 && !contrasenaValida && (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            La contraseña debe tener mínimo 8 caracteres.
          </Text>
        )}
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors, isDark: boolean) =>
  StyleSheet.create({
    container: {
      width: "100%",
      paddingVertical: 10,
      gap: 20,
    },
    inputGroup: { gap: 8 },
    label: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.strongText,
    },
    input: {
      height: 52,
      borderWidth: 1.5,
      borderColor: isDark ? colors.primarySoft : colors.border,
      borderRadius: 26,
      paddingHorizontal: 20,
      fontSize: 16,
      color: colors.text,
      backgroundColor: colors.transparent,
    },
    error: {
      color: colors.danger,
      fontSize: 13,
    },
    forgotPasswordButton: {
      alignSelf: "flex-start",
      marginTop: 4,
      marginBottom: 30,
    },
    forgotPasswordText: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.link,
    },
  });
