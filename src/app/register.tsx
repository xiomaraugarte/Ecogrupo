import Head from "expo-router/head";

import Buttonprin from "@/components/Buttonprin";
import Header from "@/components/Header";
import RegisterForm from "@/components/RegisterForm";
import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";

export default function Register() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const [name, setName] = useState("");
  const [pais, setPais] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasenia, setContrasenia] = useState("");

  const registrarUsuario = () => {
    // Validar que los campos no estén vacíos
    if (!name.trim() || !correo.trim() || !contrasenia.trim()) {
      Alert.alert(
        "Campos incompletos",
        "Por favor, completa tu nombre, correo y contraseña.",
      );
      return;
    }

    // Validar que el nombre tenga mínimo 3 letras
    const nombreValido = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/.test(name.trim());

    if (!nombreValido) {
      Alert.alert(
        "Nombre inválido",
        "El nombre debe tener como mínimo 3 letras.",
      );
      return;
    }

    // Validar que la contraseña tenga mínimo 8 caracteres
    if (contrasenia.length < 8) {
      Alert.alert(
        "Contraseña inválida",
        "La contraseña debe tener como mínimo 8 caracteres.",
      );
      return;
    }

    // Si todas las validaciones son correctas
    Alert.alert(
      "¡Registro exitoso!",
      "Bienvenido a EcoGrupo. Tu cuenta ha sido creada.",
      [
        {
          text: "Continuar",
          onPress: () => router.replace("/Home"),
        },
      ],
    );
  };

  return (
    <>
      <Head>
        <title>Crear cuenta | Ecogrupo</title>

        <meta
          name="description"
          content="Descripción de esta sección de Ecogrupo."
        />

        <meta name="robots" content="index, follow" />
      </Head>

      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Header />

          <RegisterForm
            nombre={name}
            setNombre={setName}
            pais={pais}
            setPais={setPais}
            correo={correo}
            setCorreo={setCorreo}
            contrasena={contrasenia}
            setContrasena={setContrasenia}
          />

          <Buttonprin onPress={registrarUsuario} />
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: 20, gap: 16 },
});
