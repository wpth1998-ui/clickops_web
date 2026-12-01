import {
  consultationSlotId,
  isSlotInPast,
  yangonWeekdayIndex,
} from './consultation-slots';
import { slotsFromWindows, type WeeklyWindow } from './weekly-windows';

export type SlotState = 'open' | 'closed' | 'booked' | 'passed';

export type SlotOverrideInput = {
  minute: number;
  available: boolean;
};

/**
 * Display rules for the admin day editor. The database function
 * consultation_open_slots is what the public form and the booking write use.
 * Keep the same order: a confirmed booking wins, then an explicit override,
 * then a whole-day block, then the weekly window.
 */
export function daySlotStates(input: {
  ymd: string;
  windows: WeeklyWindow[];
  dayBlocked: boolean;
  overrides: SlotOverrideInput[];
  bookedMinutes: number[];
}): { minute: number; state: SlotState; slotId: string }[] {
  const weekday = yangonWeekdayIndex(input.ymd);
  const weekly = new Set(slotsFromWindows(input.windows, weekday));
  const overrides = new Map(input.overrides.map((item) => [item.minute, item.available]));
  const booked = new Set(input.bookedMinutes);
  const minutes = new Set<number>([...weekly, ...overrides.keys(), ...booked]);

  return [...minutes]
    .sort((a, b) => a - b)
    .map((minute) => {
      const hour = Math.floor(minute / 60);
      const mins = minute % 60;
      const slotId = consultationSlotId(input.ymd, hour, mins);
      if (isSlotInPast(input.ymd, hour, mins)) {
        return { minute, state: 'passed' as const, slotId };
      }
      if (booked.has(minute)) {
        return { minute, state: 'booked' as const, slotId };
      }
      if (overrides.has(minute)) {
        return {
          minute,
          state: overrides.get(minute) ? ('open' as const) : ('closed' as const),
          slotId,
        };
      }
      if (input.dayBlocked || !weekly.has(minute)) {
        return { minute, state: 'closed' as const, slotId };
      }
      return { minute, state: 'open' as const, slotId };
    });
}

/** null deletes the override so the weekly window and day block decide. */
export function overrideForToggle(input: {
  minute: number;
  inWeekly: boolean;
  dayBlocked: boolean;
  current: 'open' | 'closed';
}): boolean | null {
  const nextOpen = input.current === 'closed';
  const baselineOpen = input.inWeekly && !input.dayBlocked;
  if (nextOpen === baselineOpen) return null;
  return nextOpen;
}
