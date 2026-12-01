export const YANGON_TZ = 'Asia/Yangon';

export const SESSION_MINUTES = 30;

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export function yangonDateKey(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: YANGON_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const y = parts.find((p) => p.type === 'year')?.value ?? '';
  const m = parts.find((p) => p.type === 'month')?.value ?? '';
  const d = parts.find((p) => p.type === 'day')?.value ?? '';
  return `${y}-${m}-${d}`;
}

export function yangonWeekdayShort(ymd: string): string {
  const anchor = new Date(`${ymd}T12:00:00+06:30`);
  return new Intl.DateTimeFormat('en-US', {
    timeZone: YANGON_TZ,
    weekday: 'short',
  }).format(anchor);
}

function isWeekendYmd(ymd: string): boolean {
  const day = yangonWeekdayShort(ymd);
  return day === 'Sat' || day === 'Sun';
}

function rangeSlotStarts(
  startHour: number,
  startMinute: number,
  endHour: number,
  endMinute: number
): Array<{ h: number; m: number }> {
  const slots: Array<{ h: number; m: number }> = [];
  let minutes = startHour * 60 + startMinute;
  const end = endHour * 60 + endMinute;

  while (minutes + SESSION_MINUTES <= end) {
    slots.push({ h: Math.floor(minutes / 60), m: minutes % 60 });
    minutes += SESSION_MINUTES;
  }
  return slots;
}

export function slotStartsForYmd(ymd: string): Array<{ h: number; m: number }> {
  if (isWeekendYmd(ymd)) {
    return [
      ...rangeSlotStarts(10, 0, 15, 0),
      ...rangeSlotStarts(20, 0, 22, 0),
    ];
  }
  return rangeSlotStarts(20, 30, 21, 30);
}

export function consultationSlotId(ymd: string, h: number, m: number): string {
  return `${ymd}T${pad2(h)}:${pad2(m)}:00+06:30`;
}

export function parseConsultationSlotId(id: string): {
  ymd: string;
  h: number;
  m: number;
} | null {
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):00\+06:30$/.exec(id);
  if (!match) return null;
  const ymd = match[1];
  const h = Number(match[2]);
  const m = Number(match[3]);
  if (!Number.isInteger(h) || !Number.isInteger(m)) return null;
  if (h < 0 || h > 23 || (m !== 0 && m !== 30)) return null;
  return { ymd, h, m };
}

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/** 0 = Sunday … 6 = Saturday, matching Postgres `extract(dow)`. */
export function yangonWeekdayIndex(ymd: string): number {
  const short = yangonWeekdayShort(ymd);
  const index = WEEKDAY_INDEX[short];
  return index ?? 0;
}

export function addDaysYmd(ymd: string, days: number): string {
  const cursor = new Date(`${ymd}T12:00:00+06:30`);
  return yangonDateKey(new Date(cursor.getTime() + days * 24 * 60 * 60 * 1000));
}

export function slotIdFromInstant(instant: Date): string | null {
  if (Number.isNaN(instant.getTime())) return null;
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: YANGON_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(instant);
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  let hour = Number(pick('hour'));
  if (hour === 24) hour = 0;
  const minute = Number(pick('minute'));
  const ymd = `${pick('year')}-${pick('month')}-${pick('day')}`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return null;
  if (!Number.isInteger(hour) || !Number.isInteger(minute)) return null;
  return consultationSlotId(ymd, hour, minute);
}

export function formatMinuteOfDay(mins: number): string {
  if (mins === 1440) return '12:00 AM (next day)';
  const hour = Math.floor(mins / 60);
  const minute = mins % 60;
  return formatSlotTimeMmt(hour, minute);
}

export function formatSlotTimeMmt(h: number, m: number): string {
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${pad2(m)} ${period}`;
}

export function formatSlotLabel(ymd: string, h: number, m: number): string {
  const start = formatSlotTimeMmt(h, m);
  const endMin = h * 60 + m + SESSION_MINUTES;
  const endH = Math.floor(endMin / 60);
  const endM = endMin % 60;
  const end = formatSlotTimeMmt(endH, endM);
  const weekday = yangonWeekdayShort(ymd);
  const prettyDate = new Intl.DateTimeFormat('en-US', {
    timeZone: YANGON_TZ,
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${ymd}T12:00:00+06:30`));
  return `${weekday}, ${prettyDate} · ${start} – ${end} (Myanmar Time)`;
}

export function yangonNowMinutes(): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: YANGON_TZ,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  return hour * 60 + minute;
}

export function isSlotInPast(ymd: string, h: number, m: number): boolean {
  const today = yangonDateKey(new Date());
  if (ymd < today) return true;
  if (ymd > today) return false;
  return h * 60 + m <= yangonNowMinutes();
}

/** Upcoming bookable calendar days (inclusive of today), Yangon dates. */
export function upcomingYmdDays(count = 42): string[] {
  const days: string[] = [];
  const start = yangonDateKey(new Date());
  let cursor = new Date(`${start}T12:00:00+06:30`);

  for (let i = 0; i < count; i++) {
    if (i > 0) {
      cursor = new Date(cursor.getTime() + 24 * 60 * 60 * 1000);
    }
    days.push(
      new Intl.DateTimeFormat('en-CA', {
        timeZone: YANGON_TZ,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(cursor)
    );
  }
  return days;
}

export function formatDayButtonLabel(ymd: string): {
  weekday: string;
  dayNum: string;
  month: string;
} {
  const anchor = new Date(`${ymd}T12:00:00+06:30`);
  const weekday = new Intl.DateTimeFormat('en-US', {
    timeZone: YANGON_TZ,
    weekday: 'short',
  }).format(anchor);
  const dayNum = new Intl.DateTimeFormat('en-US', {
    timeZone: YANGON_TZ,
    day: 'numeric',
  }).format(anchor);
  const month = new Intl.DateTimeFormat('en-US', {
    timeZone: YANGON_TZ,
    month: 'short',
  }).format(anchor);
  return { weekday, dayNum, month };
}