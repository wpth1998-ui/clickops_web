import type { WeeklyWindow } from './weekly-windows';

export type BookingRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  service: string;
  budget: string | null;
  message: string;
  slotId: string;
  slotLabel: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
};

export type AvailabilitySnapshot = {
  timezone: 'Asia/Yangon';
  sessionMinutes: 30;
  days: string[];
  weeklyWindows: WeeklyWindow[];
  dayBlocks: string[];
  overrides: { slotId: string; available: boolean }[];
  calendarBookings: BookingRecord[];
  recentBookings: BookingRecord[];
};
