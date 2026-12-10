// Web fallback. Metro resolves notifications.native.ts on Android and iOS.
import { DEFAULT_NOTIFICATION_PREFERENCES, type NotificationPreferences } from "@/storage/notificationSchedule";

export async function getNotificationPreferences(): Promise<NotificationPreferences> {
  return { ...DEFAULT_NOTIFICATION_PREFERENCES };
}
export async function hasNotificationPermission(): Promise<boolean> { return false; }
export async function syncNotifications(): Promise<void> {}
export async function setNotificationPreference(
  _key: keyof NotificationPreferences, _enabled: boolean,
): Promise<NotificationPreferences> { throw new Error("Disponible en la aplicación móvil."); }
export async function afterRecycling(_points: number, _activatedWeek: boolean): Promise<void> {}
export async function sendReminderTest(): Promise<void> { throw new Error("Disponible en la aplicación móvil."); }
export function subscribeToNotificationTaps(_onTap: (target: "map" | "profile") => void): () => void {
  return () => {};
}
