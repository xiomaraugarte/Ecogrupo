import { useEffect, useState } from "react";
import { useRootNavigationState, useRouter, useSegments } from "expo-router";
import { AppState } from "react-native";
import { subscribeToNotificationTaps, syncNotifications } from "@/services/notifications";

export default function NotificationBridge() {
  const router = useRouter();
  const segments = useSegments();
  const root = useRootNavigationState();
  const [target, setTarget] = useState<"map" | "profile" | null>(null);

  useEffect(() => {
    const sync = () => void syncNotifications().catch(console.warn);
    sync();
    const unsubscribe = subscribeToNotificationTaps(setTarget);
    const appState = AppState.addEventListener("change", state => {
      if (state === "active") sync();
    });
    return () => { unsubscribe(); appState.remove(); };
  }, []);

  useEffect(() => {
    // Wait for the app's existing onboarding/login flow and navigation tree.
    if (!root?.key || !target || segments[0] !== "(tabs)") return;
    setTarget(null);
    router.navigate(target === "map" ? "/(tabs)/map" : "/(tabs)/profile");
  }, [root?.key, segments, target, router]);

  return null;
}
