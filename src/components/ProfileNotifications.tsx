import { useEffect, useRef, useState } from "react";
import { Alert, AppState, Linking, Platform, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import type { AppTheme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";
import { DEFAULT_NOTIFICATION_PREFERENCES, type NotificationPreferences } from "@/storage/notificationSchedule";
import { getNotificationPreferences, hasNotificationPermission, sendReminderTest, setNotificationPreference } from "@/services/notifications";

export default function ProfileNotifications() {
  const { theme, colors, isDark } = useAppTheme();
  const styles = createStyles(theme);
  const [prefs, setPrefs] = useState(DEFAULT_NOTIFICATION_PREFERENCES);
  const [granted, setGranted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);

  const refresh = async () => {
    const [saved, permission] = await Promise.all([getNotificationPreferences(), hasNotificationPermission()]);
    setPrefs(saved);
    setGranted(permission);
    setLoaded(true);
  };

  useEffect(() => {
    if (Platform.OS === "web") return;
    const read = () => { if (!busyRef.current) void refresh().catch(console.warn); };
    read();
    const subscription = AppState.addEventListener("change", state => {
      if (state === "active") read();
    });
    return () => subscription.remove();
  }, []);

  const run = async (work: () => Promise<unknown>) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    try {
      await work();
    } catch (error) {
      Alert.alert("Notificaciones", error instanceof Error ? error.message : "Inténtalo nuevamente.");
    } finally {
      await refresh().catch(console.warn);
      busyRef.current = false;
      setBusy(false);
    }
  };

  const toggle = (key: keyof NotificationPreferences, value: boolean) => {
    void run(() => setNotificationPreference(key, value));
  };

  if (Platform.OS === "web") return null;

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <MaterialIcons name="notifications-none" size={theme.icon.md} color={colors.primary} />
        <Text style={styles.title}>Notificaciones</Text>
      </View>
      <Text style={styles.description}>Elige qué notificaciones deseas recibir.</Text>
      {([
        ["reminders", "Recordatorios de reciclaje", "Un aviso el sábado a las 10:00 si aún no reciclaste esta semana. Se programan hasta cuatro semanas y se renuevan al usar la app."],
        ["confirmations", "Confirmaciones de reciclaje", "Un aviso con los puntos obtenidos después de registrar tu reciclaje."],
      ] as const).map(([key, title, description]) => (
        <View key={key} style={styles.row}>
          <View style={styles.info}>
            <Text style={styles.label}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>
          <View style={styles.switchArea}>
            <Switch value={prefs[key]} onValueChange={value => toggle(key, value)}
              disabled={!loaded || busy} accessibilityLabel={title}
              accessibilityHint={description}
              trackColor={{ false: colors.textMuted, true: colors.primary }}
              thumbColor={isDark ? colors.black : colors.white} />
          </View>
        </View>
      ))}
      {loaded && !granted && (prefs.reminders || prefs.confirmations) && (
        <Pressable style={styles.action} accessibilityRole="button"
          onPress={() => void Linking.openSettings().catch(console.warn)}>
          <Text style={styles.actionText}>Permitir avisos en ajustes del celular</Text>
        </Pressable>
      )}
      {prefs.reminders && granted && (
        <Pressable style={styles.action} accessibilityRole="button" disabled={busy}
          onPress={() => void run(async () => {
            await sendReminderTest();
            Alert.alert("Prueba programada", "En unos segundos recibirás un aviso de prueba. Puedes salir de la aplicación para comprobarlo.");
          })}>
          <Text style={styles.actionText}>Probar recordatorio</Text>
        </Pressable>
      )}
      <Text style={styles.description}>Puedes cambiar tus preferencias en cualquier momento. No afecta tus puntos ni tu acceso a la app.</Text>
    </View>
  );
}

const createStyles = (theme: AppTheme) => StyleSheet.create({
  card: { backgroundColor: theme.colors.card, borderRadius: theme.radius.md,
    padding: theme.spacing.md, gap: theme.spacing.sm, borderWidth: 1, borderColor: theme.colors.border },
  heading: { flexDirection: "row", alignItems: "center", gap: theme.spacing.sm },
  title: { fontSize: theme.text.title, fontWeight: "700", color: theme.colors.text },
  description: { fontSize: theme.text.small, color: theme.colors.textMuted },
  row: { flexDirection: "row", alignItems: "center", gap: theme.spacing.sm,
    paddingVertical: theme.spacing.sm, borderTopWidth: 1, borderTopColor: theme.colors.border },
  info: { flex: 1, gap: theme.spacing.xs },
  label: { fontSize: theme.text.body, color: theme.colors.text, fontWeight: "600" },
  switchArea: { minHeight: 48, minWidth: 48, justifyContent: "center", alignItems: "center" },
  action: { minHeight: 48, justifyContent: "center", alignItems: "center",
    padding: theme.spacing.sm, backgroundColor: theme.colors.buttonSecondary, borderRadius: theme.button.borderRadius },
  actionText: { fontSize: theme.text.body, color: theme.colors.buttonSecondaryText, fontWeight: "600", textAlign: "center" },
});
