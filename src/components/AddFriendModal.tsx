import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { useRecycling } from "@/context/RecyclingContext";
import { useAppTheme } from "@/hooks/useAppTheme";
import { loadFriends, saveFriends, type Friend } from "@/storage/data";
import { createStyles } from "./EditProfileModal.styles";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function AddFriendModal({ visible, onClose }: Props) {
  const { theme } = useAppTheme();
  const styles = createStyles(theme);
  const { refreshFriends } = useRecycling();

  const [friendName, setFriendName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setFriendName("");
    }
  }, [visible]);

  const handleAddFriend = async () => {
    if (isSaving) return;

    const trimmedName = friendName.trim();
    if (!trimmedName) {
      Alert.alert(
        "Dato incompleto",
        "Introduce el nombre o usuario de tu amigo.",
      );
      return;
    }

    setIsSaving(true);

    try {
      const currentFriends = await loadFriends();
      const alreadyExists = currentFriends.some(
        (f) => f.name.toLowerCase() === trimmedName.toLowerCase(),
      );

      if (alreadyExists) {
        Alert.alert(
          "Amigo ya agregado",
          `${trimmedName} ya está en tu lista de amigos.`,
        );
        setIsSaving(false);
        return;
      }

      const newFriend: Friend = {
        id: Date.now().toString(),
        name: trimmedName,
        points: 0,
      };

      await saveFriends([...currentFriends, newFriend]);
      await refreshFriends();
      Alert.alert(
        "¡Amigo añadido!",
        `${trimmedName} ha sido agregado a tu grupo en EcoGrupo.`,
      );
      onClose();
    } catch {
      Alert.alert("Error", "No se pudo añadir al amigo.");
    } finally {
      setIsSaving(false);
    }
  };

  const closeModal = () => {
    if (!isSaving) onClose();
  };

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
              <Text style={styles.title}>Añadir amigos</Text>

              <Pressable
                style={styles.closeButton}
                onPress={closeModal}
                disabled={isSaving}
                accessibilityRole="button"
                accessibilityLabel="Cerrar ventana de añadir amigos"
              >
                <MaterialIcons
                  name="close"
                  size={28}
                  color={theme.colors.text}
                />
              </Pressable>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Nombre o usuario</Text>

              <TextInput
                style={styles.input}
                value={friendName}
                onChangeText={setFriendName}
                autoCapitalize="words"
                maxLength={40}
                editable={!isSaving}
                placeholder="Ej. María Gómez"
                placeholderTextColor={theme.colors.textMuted}
                accessibilityLabel="Nombre o usuario del amigo"
              />
            </View>

            <Pressable
              style={styles.saveButton}
              onPress={handleAddFriend}
              disabled={isSaving}
              accessibilityRole="button"
              accessibilityLabel={isSaving ? "Añadiendo amigo" : "Añadir amigo"}
            >
              <Text style={styles.saveText}>
                {isSaving ? "Añadiendo..." : "Añadir"}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={closeModal}
              disabled={isSaving}
              accessibilityRole="button"
              accessibilityLabel="Cancelar"
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
