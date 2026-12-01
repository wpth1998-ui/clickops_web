import { SESSION_MINUTES } from './consultation-slots';

export type WeeklyWindow = {
  weekday: number;
  startMinute: number;
  endMinute: number;
};

/** Previous fixed public schedule, used as a draft the owner can publish. */
export const SUGGESTED_WEEKLY_WINDOWS: WeeklyWindow[] = [
  ...[1, 2, 3, 4, 5].map((weekday) => ({
    weekday,
    startMinute: 20 * 60 + 30,
    endMinute: 21 * 60 + 30,
  })),
  ...[0, 6].flatMap((weekday) => [
    { weekday, startMinute: 10 * 60, endMinute: 15 * 60 },
    { weekday, startMinute: 20 * 60, endMinute: 22 * 60 },
  ]),
];

export function slotsFromWindows(windows: WeeklyWindow[], weekday: number): number[] {
  const starts = new Set<number>();
  for (const window of windows) {
    if (window.weekday !== weekday) continue;
    for (
      let minute = window.startMinute;
      minute + SESSION_MINUTES <= window.endMinute;
      minute += SESSION_MINUTES
    ) {
      starts.add(minute);
    }
  }
  return [...starts].sort((a, b) => a - b);
}

export function validateWeeklyWindows(windows: WeeklyWindow[]): string | null {
  if (windows.length > 48) return 'Too many weekly hours.';

  const byDay = new Map<number, WeeklyWindow[]>();
  for (const window of windows) {
    if (!Number.isInteger(window.weekday) || window.weekday < 0 || window.weekday > 6) {
      return 'Choose a valid day.';
    }
    if (
      !Number.isInteger(window.startMinute) ||
      !Number.isInteger(window.endMinute) ||
      window.startMinute < 0 ||
      window.startMinute > 1410 ||
      window.startMinute % 30 !== 0 ||
      window.endMinute < 30 ||
      window.endMinute > 1440 ||
      window.endMinute % 30 !== 0 ||
      window.endMinute < window.startMinute + SESSION_MINUTES
    ) {
      return 'Each block must start and end on a 30-minute mark, and last at least 30 minutes.';
    }
    const list = byDay.get(window.weekday) ?? [];
    list.push(window);
    byDay.set(window.weekday, list);
  }

  for (const list of byDay.values()) {
    const ordered = [...list].sort((a, b) => a.startMinute - b.startMinute);
    for (let i = 1; i < ordered.length; i++) {
      if (ordered[i].startMinute < ordered[i - 1].endMinute) {
        return 'Weekly hours on the same day cannot overlap.';
      }
    }
  }

  return null;
}

export function halfHourOptions(includeEndOfDay: boolean): number[] {
  const last = includeEndOfDay ? 1440 : 1410;
  const options: number[] = [];
  for (let minute = includeEndOfDay ? 30 : 0; minute <= last; minute += 30) {
    options.push(minute);
  }
  return options;
}
