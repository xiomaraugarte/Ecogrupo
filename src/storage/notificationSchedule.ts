export type NotificationPreferences = {
  reminders: boolean;
  confirmations: boolean;
};

export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  reminders: false,
  confirmations: false,
};

// Schedule at most four calendar weeks; refresh when the app is used again.
// Local calendar dates match the Monday-Sunday recycling goal.
export function getReminderDates(now: Date, recycledThisWeek: boolean): Date[] {
  const monday = new Date(now);
  monday.setHours(10, 0, 0, 0);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  const dates: Date[] = [];

  for (let week = 0; week < 4; week += 1) {
    if (week === 0 && recycledThisWeek) continue;
    const saturday = new Date(monday);
    saturday.setDate(monday.getDate() + 5 + week * 7);
    if (saturday.getTime() > now.getTime()) dates.push(saturday);
  }
  return dates;
}

export function localDateKey(date: Date): string {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")].join("-");
}
