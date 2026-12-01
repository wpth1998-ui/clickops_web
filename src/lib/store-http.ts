import { jsonNoStore } from '@/lib/admin-guard';
import { StoreError } from '@/lib/supabase-admin';

const PUBLIC_MESSAGES: Record<string, string> = {
  slot_unavailable: 'That time is no longer open. Please choose another.',
  slot_booked: 'That time already has a booking.',
  invalid_windows: 'Those weekly hours are not valid.',
  overlapping_windows: 'Weekly hours on the same day cannot overlap.',
  invalid_date: 'That date cannot be changed.',
  invalid_slot: 'That time cannot be changed.',
  invalid_booking: 'Check the booking details and try again.',
  not_found: 'That booking is no longer active.',
  not_configured: 'Booking is not configured yet.',
  not_ready: 'Booking storage is not ready yet.',
  unavailable: 'Booking storage is unavailable. Try again shortly.',
};

export function storeErrorResponse(err: unknown, audience: 'public' | 'admin') {
  if (err instanceof StoreError) {
    if (audience === 'public') {
      if (err.code === 'slot_unavailable') {
        return jsonNoStore(
          { error: PUBLIC_MESSAGES.slot_unavailable, code: 'slot_unavailable' },
          409
        );
      }
      if (err.code === 'invalid_booking') {
        return jsonNoStore({ error: PUBLIC_MESSAGES.invalid_booking, code: 'invalid_booking' }, 400);
      }
      return jsonNoStore(
        {
          error: 'Consultation times are unavailable right now. Please try again or email us.',
          code: 'unavailable',
        },
        503
      );
    }
    return jsonNoStore(
      { error: PUBLIC_MESSAGES[err.code] ?? 'Something went wrong. Try again.', code: err.code },
      err.status
    );
  }
  console.error('[store] unexpected', err instanceof Error ? err.name : 'error');
  return jsonNoStore(
    {
      error:
        audience === 'public'
          ? 'Consultation times are unavailable right now. Please try again or email us.'
          : 'Something went wrong. Try again.',
    },
    503
  );
}
