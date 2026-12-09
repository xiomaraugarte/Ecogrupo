import { MaterialIcons } from "@expo/vector-icons";
import { File, Paths } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";

import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { useProfile } from "@/context/ProfileContext";
import { useAppTheme } from "@/hooks/useAppTheme";
import { createStyles } from "./EditProfileModal.styles";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function EditProfileModal({ visible, onClose }: Props) {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);
  const { profile, updateProfile } = useProfile();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isPicking, setIsPicking] = useState(false);

  useEffect(() => {
    if (visible) {
      setFirstName(profile.firstName);
      setLastName(profile.lastName);
      setPhotoUri(profile.photoUri);
    }
  }, [visible, profile]);

  const selectPhoto = async () => {
    setIsPicking(true);

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert("Error", "No se pudo seleccionar la fotografía.");
    } finally {
      setIsPicking(false);
    }
  };

  const saveProfile = async () => {
    if (isSaving || isPicking) return;

    if (!firstName.trim() || !lastName.trim()) {
      Alert.alert("Datos incompletos", "Introduce tu nombre y apellido.");
      return;
    }

    setIsSaving(true);

    try {
      let savedPhotoUri = photoUri;

      if (photoUri && photoUri !== profile.photoUri) {
        if (Platform.OS === "web") {
          savedPhotoUri = photoUri;
        } else {
          const source = new File(photoUri);

          const destination = new File(
            Paths.document,
            `profile-${Date.now()}-${source.name}`,
          );

          source.copy(destination);
          savedPhotoUri = destination.uri;
        }
      }

      await updateProfile({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        photoUri: savedPhotoUri,
      });

      onClose();
    } catch {
      Alert.alert("Error", "No se pudieron guardar los cambios.");
    } finally {
      setIsSaving(false);
    }
  };

  const closeModal = () => {
    if (!isSaving && !isPicking) onClose();
  };

  const avatar = photoUri
    ? { uri: photoUri }
    : require("../../assets/images/foto_Xiomaro.png");

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={closeModal}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.modal}>
            <View style={styles.header}>
              <Text style={styles.title}>Editar perfil</Text>

              <Pressable
                style={styles.closeButton}
                onPress={closeModal}
                disabled={isSaving || isPicking}
                accessibilityRole="button"
                accessibilityLabel="Cerrar ventana de editar perfil"
              >
                <MaterialIcons
                  name="close"
                  size={28}
                  color={theme.colors.text}
                />
              </Pressable>
            </View>

            <Pressable
              style={styles.photoContainer}
              onPress={selectPhoto}
              disabled={isPicking || isSaving}
              accessibilityRole="button"
              accessibilityLabel="Seleccionar fotografía de perfil"
            >
              <Image
                source={avatar}
                style={styles.avatar}
                resizeMode="cover"
                accessible={false}
              />

              <View style={styles.camera}>
                <MaterialIcons
                  name="photo-camera"
                  size={22}
                  color={theme.colors.white}
                />
              </View>
            </Pressable>

            <Pressable
              style={styles.changePhotoButton}
              onPress={selectPhoto}
              disabled={isPicking || isSaving}
              accessibilityRole="button"
              accessibilityLabel="Cambiar foto de perfil"
            >
              <Text style={styles.changePhoto}>Cambiar foto</Text>
            </Pressable>

            <View style={styles.field}>
              <Text style={styles.label}>Nombre</Text>

              <TextInput
                style={styles.input}
                value={firstName}
                onChangeText={setFirstName}
                autoCapitalize="words"
                maxLength={40}
                editable={!isSaving}
                placeholder="Nombre"
                placeholderTextColor={theme.colors.textMuted}
                accessibilityLabel="Nombre"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Apellido</Text>

              <TextInput
                style={styles.input}
                value={lastName}
                onChangeText={setLastName}
                autoCapitalize="words"
                maxLength={40}
                editable={!isSaving}
                placeholder="Apellido"
                placeholderTextColor={theme.colors.textMuted}
                accessibilityLabel="Apellido"
              />
            </View>

            <Pressable
              style={styles.saveButton}
              onPress={saveProfile}
              disabled={isSaving || isPicking}
              accessibilityRole="button"
              accessibilityLabel={
                isSaving ? "Guardando cambios" : "Guardar cambios del perfil"
              }
            >
              <Text style={styles.saveText}>
                {isSaving ? "Guardando..." : "Guardar"}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={closeModal}
              disabled={isSaving || isPicking}
              accessibilityRole="button"
              accessibilityLabel="Cancelar edición de perfil"
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
