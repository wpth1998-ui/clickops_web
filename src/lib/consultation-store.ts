import {
  addDaysYmd,
  formatSlotLabel,
  isSlotInPast,
  parseConsultationSlotId,
  slotIdFromInstant,
  upcomingYmdDays,
} from '@/lib/consultation-slots';
import {
  getSupabaseAdminConfig,
  StoreError,
  supabaseGet,
  supabaseRpc,
} from '@/lib/supabase-admin';
import type { AvailabilitySnapshot, BookingRecord } from '@/lib/booking-types';
import type { WeeklyWindow } from '@/lib/weekly-windows';

export type { AvailabilitySnapshot, BookingRecord };

const HORIZON_DAYS = 42;

type WindowRow = {
  weekday: number;
  start_minute: number;
  end_minute: number;
};

type BlockRow = { block_date: string };
type OverrideRow = { slot_starts_at: string; available: boolean };
type BookingRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  service: string;
  budget: string | null;
  message: string;
  slot_starts_at: string;
  slot_label: string;
  status: string;
  created_at: string;
};

function ownerId(): string {
  const cfg = getSupabaseAdminConfig();
  if (!cfg) throw new StoreError('Booking storage is not configured.', 503, 'not_configured');
  return cfg.ownerId;
}

function toBooking(row: BookingRow): BookingRecord | null {
  const slotId = slotIdFromInstant(new Date(row.slot_starts_at));
  if (!slotId) return null;
  if (row.status !== 'confirmed' && row.status !== 'cancelled') return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    service: row.service,
    budget: row.budget,
    message: row.message,
    slotId,
    slotLabel: row.slot_label,
    status: row.status,
    createdAt: row.created_at,
  };
}

export function horizon(): { days: string[]; from: string; to: string; startIso: string; endIso: string } {
  const days = upcomingYmdDays(HORIZON_DAYS);
  const from = days[0] ?? '';
  const to = days[days.length - 1] ?? from;
  return {
    days,
    from,
    to,
    startIso: `${from}T00:00:00+06:30`,
    endIso: `${addDaysYmd(to, 1)}T00:00:00+06:30`,
  };
}

export async function listOpenSlotIds(): Promise<string[]> {
  const range = horizon();
  const rows = await supabaseRpc<{ slot_starts_at: string }[]>('consultation_open_slots', {
    p_user_id: ownerId(),
    p_from: range.from,
    p_to: range.to,
  });
  const ids = new Set<string>();
  const list = Array.isArray(rows) ? rows : [];
  for (const row of list) {
    const id = slotIdFromInstant(new Date(row.slot_starts_at));
    if (!id) continue;
    const parsed = parseConsultationSlotId(id);
    if (!parsed || isSlotInPast(parsed.ymd, parsed.h, parsed.m)) continue;
    ids.add(id);
  }
  return [...ids].sort();
}

export async function bookConsultationSlot(input: {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  consultationSlot: string;
}): Promise<{ id: string; createdAt: string }> {
  const slot = parseConsultationSlotId(input.consultationSlot);
  if (!slot || isSlotInPast(slot.ymd, slot.h, slot.m)) {
    throw new StoreError('slot_unavailable', 409, 'slot_unavailable');
  }

  const payload = await supabaseRpc<BookingRow | BookingRow[]>('book_consultation', {
    p_user_id: ownerId(),
    p_name: input.name,
    p_email: input.email,
    p_phone: input.phone,
    p_company: input.company,
    p_service: input.service,
    p_budget: input.budget,
    p_message: input.message,
    p_slot_starts_at: new Date(input.consultationSlot).toISOString(),
    p_slot_label: formatSlotLabel(slot.ymd, slot.h, slot.m),
  });
  const row = Array.isArray(payload) ? payload[0] : payload;

  if (!row?.id) {
    throw new StoreError('Booking storage is unavailable.', 503, 'unavailable');
  }
  return { id: row.id, createdAt: row.created_at };
}

export async function loadAvailabilitySnapshot(): Promise<AvailabilitySnapshot> {
  const id = ownerId();
  const range = horizon();
  const encodedStart = encodeURIComponent(range.startIso);
  const encodedEnd = encodeURIComponent(range.endIso);
  const selectBooking =
    'id,name,email,phone,company,service,budget,message,slot_starts_at,slot_label,status,created_at';

  const [windows, blocks, overrides, recent, upcoming] = await Promise.all([
    supabaseGet<WindowRow[]>(
      `consultation_weekly_windows?user_id=eq.${id}&select=weekday,start_minute,end_minute&order=weekday.asc,start_minute.asc`
    ),
    supabaseGet<BlockRow[]>(
      `consultation_day_blocks?user_id=eq.${id}&block_date=gte.${range.from}&block_date=lte.${range.to}&select=block_date`
    ),
    supabaseGet<OverrideRow[]>(
      `consultation_slot_overrides?user_id=eq.${id}&slot_starts_at=gte.${encodedStart}&slot_starts_at=lt.${encodedEnd}&select=slot_starts_at,available`
    ),
    supabaseGet<BookingRow[]>(
      `consultation_bookings?user_id=eq.${id}&select=${selectBooking}&order=created_at.desc&limit=40`
    ),
    supabaseGet<BookingRow[]>(
      `consultation_bookings?user_id=eq.${id}&status=eq.confirmed&slot_starts_at=gte.${encodedStart}&slot_starts_at=lt.${encodedEnd}&select=${selectBooking}`
    ),
  ]);

  return {
    timezone: 'Asia/Yangon',
    sessionMinutes: 30,
    days: range.days,
    weeklyWindows: (windows ?? []).map((row) => ({
      weekday: row.weekday,
      startMinute: row.start_minute,
      endMinute: row.end_minute,
    })),
    dayBlocks: (blocks ?? []).map((row) => row.block_date.slice(0, 10)),
    overrides: (overrides ?? []).flatMap((row) => {
      const slotId = slotIdFromInstant(new Date(row.slot_starts_at));
      return slotId ? [{ slotId, available: row.available }] : [];
    }),
    calendarBookings: (upcoming ?? []).flatMap((row) => {
      const booking = toBooking(row);
      return booking ? [booking] : [];
    }),
    recentBookings: (recent ?? []).flatMap((row) => {
      const booking = toBooking(row);
      return booking ? [booking] : [];
    }),
  };
}

export async function replaceWeeklyWindows(windows: WeeklyWindow[]): Promise<void> {
  await supabaseRpc<void>('replace_consultation_weekly_windows', {
    p_user_id: ownerId(),
    p_windows: windows.map((window) => ({
      weekday: window.weekday,
      start_minute: window.startMinute,
      end_minute: window.endMinute,
    })),
  });
}

export async function setDayBlock(date: string, blocked: boolean): Promise<void> {
  await supabaseRpc<void>('set_consultation_day_block', {
    p_user_id: ownerId(),
    p_date: date,
    p_blocked: blocked,
  });
}

export async function setSlotOverride(
  slotId: string,
  available: boolean | null
): Promise<void> {
  const slot = parseConsultationSlotId(slotId);
  if (!slot) throw new StoreError('invalid_slot', 400, 'invalid_slot');
  await supabaseRpc<void>('set_consultation_slot_override', {
    p_user_id: ownerId(),
    p_slot_starts_at: new Date(slotId).toISOString(),
    p_available: available,
  });
}

export async function cancelBooking(bookingId: string): Promise<void> {
  await supabaseRpc<void>('cancel_consultation_booking', {
    p_user_id: ownerId(),
    p_booking_id: bookingId,
  });
}
