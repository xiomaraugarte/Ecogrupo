import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { getTodayDate, INITIAL_USER, loadPointsLog } from "@/storage/data";
import { calculateStreak } from "@/storage/recycling";
import {
  DEFAULT_NOTIFICATION_PREFERENCES, getReminderDates, localDateKey,
  type NotificationPreferences,
} from "@/storage/notificationSchedule";

const KEY = "@ecogrupo/notificationPreferences";
const REMINDERS = "ecogrupo-reminders";
const CONFIRMATIONS = "ecogrupo-confirmations";
const PREFIX = "ecogrupo-weekly-";
const TEST_ID = "ecogrupo-reminder-test";
const REMINDER_TITLE = "¡Recicla a tu ritmo!";
const REMINDER_BODY = "Si tienes materiales para reciclar, consulta los puntos de acopio en nuestro mapa.";
let queue: Promise<unknown> = Promise.resolve();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

function runSerial<T>(work: () => Promise<T>): Promise<T> {
  const next = queue.then(work, work);
  queue = next.catch(() => undefined);
  return next;
}

async function createChannels() {
  if (Platform.OS !== "android") return;
  for (const [id, name] of [[REMINDERS, "Recordatorios de reciclaje"],
    [CONFIRMATIONS, "Confirmaciones de reciclaje"]]) {
    await Notifications.setNotificationChannelAsync(id, {
      name, importance: Notifications.AndroidImportance.DEFAULT,
      sound: null, enableVibrate: false, showBadge: false,
    });
  }
}

export async function getNotificationPreferences(): Promise<NotificationPreferences> {
  const saved = await AsyncStorage.getItem(KEY);
  if (!saved) return { ...DEFAULT_NOTIFICATION_PREFERENCES };
  const parsed = JSON.parse(saved);
  return { reminders: parsed?.reminders === true, confirmations: parsed?.confirmations === true };
}

export async function hasNotificationPermission(): Promise<boolean> {
  return (await Notifications.getPermissionsAsync()).granted;
}

async function reconcile() {
  const prefs = await getNotificationPreferences();
  const granted = await hasNotificationPermission();
  const desired = new Map<string, Date>();
  if (prefs.reminders && granted) {
    await createChannels();
    const entries = (await loadPointsLog()).filter(entry => entry.userId === INITIAL_USER.id);
    const now = new Date();
    const stats = calculateStreak(entries, getTodayDate());
    for (const date of getReminderDates(now, stats.recycledThisWeek)) {
      desired.set(PREFIX + localDateKey(date), date);
    }
  }
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  for (const request of scheduled) {
    if (request.identifier === TEST_ID && (!prefs.reminders || !granted)) {
      await Notifications.cancelScheduledNotificationAsync(request.identifier);
    }
    if (request.content.data?.kind === "ecogrupo-confirmation" && (!prefs.confirmations || !granted)) {
      await Notifications.cancelScheduledNotificationAsync(request.identifier);
    }
    if (!request.identifier.startsWith(PREFIX)) continue;
    const date = desired.get(request.identifier);
    if (date && request.content.data?.scheduledAt === date.getTime()) {
      desired.delete(request.identifier);
    } else {
      await Notifications.cancelScheduledNotificationAsync(request.identifier);
    }
  }
  for (const [identifier, date] of desired) {
    if (date.getTime() <= Date.now()) continue;
    await Notifications.scheduleNotificationAsync({
      identifier,
      content: { title: REMINDER_TITLE, body: REMINDER_BODY, sound: false,
        data: { kind: "ecogrupo-reminder", scheduledAt: date.getTime() } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE,
        date, channelId: REMINDERS },
    });
  }
}

export function syncNotifications(): Promise<void> {
  return runSerial(reconcile);
}

export function setNotificationPreference(
  key: keyof NotificationPreferences, enabled: boolean,
): Promise<NotificationPreferences> {
  return runSerial(async () => {
    const old = await getNotificationPreferences();
    if (enabled) {
      await createChannels();
      let granted = await hasNotificationPermission();
      if (!granted) granted = (await Notifications.requestPermissionsAsync()).granted;
      if (!granted) throw new Error("Permite las notificaciones en los ajustes del celular para activar esta opción.");
    }
    const next = { ...old, [key]: enabled };
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
    try {
      await reconcile();
    } catch (error) {
      // Preserve the opt-out even if the operating system reports an error.
      if (enabled) await AsyncStorage.setItem(KEY, JSON.stringify(old));
      await reconcile().catch(() => undefined);
      throw error;
    }
    return next;
  });
}

export function afterRecycling(points: number, activatedWeek: boolean): Promise<void> {
  return runSerial(async () => {
    await reconcile().catch(error => console.warn("Reminder sync failed:", error));
    const prefs = await getNotificationPreferences();
    if (!prefs.confirmations || !await hasNotificationPermission()) return;
    await createChannels();
    const amount = `${points} ${points === 1 ? "EcoPunto" : "EcoPuntos"}`;
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "¡Reciclaje registrado!",
        body: `Sumaste ${amount}.${activatedWeek ? " Completaste tu objetivo semanal." : " Gracias por tu aporte."}`,
        sound: false, data: { kind: "ecogrupo-confirmation" },
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 1, channelId: CONFIRMATIONS },
    });
  });
}

export function sendReminderTest(): Promise<void> {
  return runSerial(async () => {
    const prefs = await getNotificationPreferences();
    if (!prefs.reminders || !await hasNotificationPermission()) {
      throw new Error("Activa los recordatorios y permite las notificaciones primero.");
    }
    await createChannels();
    const pending = await Notifications.getAllScheduledNotificationsAsync();
    if (pending.some(item => item.identifier === TEST_ID)) {
      await Notifications.cancelScheduledNotificationAsync(TEST_ID);
    }
    await Notifications.scheduleNotificationAsync({
      identifier: TEST_ID,
      content: { title: "Prueba de recordatorio", body: REMINDER_BODY,
        sound: false, data: { kind: "ecogrupo-reminder" } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 8, channelId: REMINDERS },
    });
  });
}

export function subscribeToNotificationTaps(onTap: (target: "map" | "profile") => void) {
  let active = true;
  const handled = new Set<string>();
  const handle = (response: Notifications.NotificationResponse | null) => {
    if (!active || !response || response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    const { identifier, content } = response.notification.request;
    const kind = content.data?.kind;
    const responseKey = `${identifier}:${response.notification.date}`;
    if (handled.has(responseKey) || (kind !== "ecogrupo-reminder" && kind !== "ecogrupo-confirmation")) return;
    handled.add(responseKey);
    onTap(kind === "ecogrupo-reminder" ? "map" : "profile");
    void Notifications.clearLastNotificationResponseAsync().catch(console.warn);
  };
  const subscription = Notifications.addNotificationResponseReceivedListener(handle);
  void Notifications.getLastNotificationResponseAsync().then(handle).catch(console.warn);
  return () => { active = false; subscription.remove(); };
}
