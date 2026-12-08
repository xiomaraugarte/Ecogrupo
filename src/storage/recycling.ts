
import type { PointsEntry } from './data';

const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK_MS = 7 * DAY_MS;

export type RecyclingWeek = {
  label: string;
  completed: boolean;
};

export function parseRecyclingCode(value: string) {
  const code = value.trim().toUpperCase();

  const match = /^ECO-([1-9]\d{0,2})-([A-Z0-9]{6})$/.exec(code);

  if (!match) {
    throw new Error(
      'Código inválido. Utiliza el formato ECO-25-ABC123.'
    );
  }

  return {
    id: `recycle:${match[2]}`,
    points: Number(match[1]),
  };
}

export function calculateBalance(entries: PointsEntry[]) {
  return entries.reduce(
    (total, entry) => total + entry.points,
    0
  );
}

function getWeekStart(date: string) {
  const day = new Date(`${date}T00:00:00Z`);
  const offset = (day.getUTCDay() + 6) % 7;

  return day.getTime() - offset * DAY_MS;
}

function getWeekLabel(weekStart: number) {
  const thursday = new Date(weekStart + 3 * DAY_MS);

  const yearStart = Date.UTC(
    thursday.getUTCFullYear(),
    0,
    1
  );

  const weekNumber = Math.ceil(
    ((thursday.getTime() - yearStart) / DAY_MS + 1) / 7
  );

  return `S${weekNumber}`;
}

export function calculateStreak(
  entries: PointsEntry[],
  today: string
) {
  const currentWeek = getWeekStart(today);

  const completedWeeks = new Set(
    entries
      .filter(entry =>
        entry.points > 0 && entry.date <= today
      )
      .map(entry => getWeekStart(entry.date))
  );

  const recycledThisWeek =
    completedWeeks.has(currentWeek);

  let week = recycledThisWeek
    ? currentWeek
    : currentWeek - WEEK_MS;

  let streak = 0;

  while (completedWeeks.has(week)) {
    streak += 1;
    week -= WEEK_MS;
  }

  const weeks: RecyclingWeek[] = Array.from(
    { length: 5 },
    (_, index) => {
      const weekStart =
        currentWeek - (4 - index) * WEEK_MS;

      return {
        label: getWeekLabel(weekStart),
        completed: completedWeeks.has(weekStart),
      };
    }
  );

  return {
    streak,
    weeks,
    recycledThisWeek,
  };
}
