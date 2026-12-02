import { MaterialIcons } from '@expo/vector-icons';
import { File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';

import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { theme } from '@/constants/theme';
import { useProfile } from '@/context/ProfileContext';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function EditProfileModal({
  visible,
  onClose,
}: Props) {
  const { profile, updateProfile } = useProfile();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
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
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert(
        'Error',
        'No se pudo seleccionar la fotografía.'
      );
    } finally {
      setIsPicking(false);
    }
  };

  const saveProfile = async () => {
    if (isSaving || isPicking) return;

    if (!firstName.trim() || !lastName.trim()) {
      Alert.alert(
        'Datos incompletos',
        'Introduce tu nombre y apellido.'
      );
      return;
    }

    setIsSaving(true);

    try {
      let savedPhotoUri = photoUri;

      if (photoUri && photoUri !== profile.photoUri) {
        if (Platform.OS === 'web') {
          savedPhotoUri = photoUri;
        } else {
          const source = new File(photoUri);

          const destination = new File(
            Paths.document,
            `profile-${Date.now()}-${source.name}`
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
      Alert.alert(
        'Error',
        'No se pudieron guardar los cambios.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const closeModal = () => {
    if (!isSaving && !isPicking) onClose();
  };

  const avatar = photoUri
    ? { uri: photoUri }
    : require('../../assets/images/foto_Xiomaro.png');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={closeModal}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.modal}>
            <View style={styles.header}>
              <Text style={styles.title}>Editar perfil</Text>

              <Pressable
                onPress={closeModal}
                disabled={isSaving || isPicking}
                accessibilityLabel="Cerrar"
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
              accessibilityLabel="Cambiar fotografía"
            >
              <Image
                source={avatar}
                style={styles.avatar}
                resizeMode="cover"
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
              onPress={selectPhoto}
              disabled={isPicking || isSaving}
            >
              <Text style={styles.changePhoto}>
                Cambiar foto
              </Text>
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
              />
            </View>

            <Pressable
              style={styles.saveButton}
              onPress={saveProfile}
              disabled={isSaving || isPicking}
              accessibilityRole="button"
            >
              <Text style={styles.saveText}>
                {isSaving ? 'Guardando...' : 'Guardar'}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={closeModal}
              disabled={isSaving || isPicking}
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: theme.colors.recyclingOverlay,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  modal: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: theme.text.title,
    fontWeight: '700',
    color: theme.colors.text,
  },
  photoContainer: {
    alignSelf: 'center',
    position: 'relative',
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: theme.colors.avatarBackground,
  },
  camera: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.buttonPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  changePhoto: {
    textAlign: 'center',
    fontSize: theme.text.body,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  field: {
    gap: theme.spacing.sm,
  },
  label: {
    fontSize: theme.text.body,
    fontWeight: '600',
    color: theme.colors.text,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: theme.colors.primarySoft,
    borderRadius: theme.button.borderRadius,
    paddingHorizontal: theme.spacing.md,
    color: theme.colors.text,
    fontSize: theme.text.body,
  },
  saveButton: {
    backgroundColor: theme.colors.buttonPrimary,
    minHeight: theme.button.minHeight,
    borderRadius: theme.button.borderRadius,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: theme.spacing.sm,
  },
  saveText: {
    color: theme.colors.buttonPrimaryText,
    fontSize: theme.button.fontSize,
    fontWeight: theme.button.fontWeight,
  },
  cancelButton: {
    backgroundColor: theme.colors.buttonSecondary,
    minHeight: theme.button.minHeight,
    borderRadius: theme.button.borderRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    color: theme.colors.buttonSecondaryText,
    fontSize: theme.button.fontSize,
    fontWeight: theme.button.fontWeight,
  },
});