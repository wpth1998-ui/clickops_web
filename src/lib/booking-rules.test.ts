import assert from 'node:assert/strict';
import test from 'node:test';
import { daySlotStates, overrideForToggle } from './availability-rules.ts';
import {
  createAdminSessionToken,
  readAdminSession,
} from './admin-session.ts';
import {
  parseConsultationSlotId,
  slotIdFromInstant,
  slotStartsForYmd,
  yangonWeekdayIndex,
} from './consultation-slots.ts';
import {
  SUGGESTED_WEEKLY_WINDOWS,
  slotsFromWindows,
  validateWeeklyWindows,
} from './weekly-windows.ts';

const OWNER = '11111111-1111-4111-8111-111111111111';

test('suggested hours match the previous public schedule', () => {
  assert.equal(yangonWeekdayIndex('2026-12-07'), 1);
  assert.equal(yangonWeekdayIndex('2026-12-06'), 0);

  const monday = slotStartsForYmd('2026-12-07').map((slot) => slot.h * 60 + slot.m);
  const sunday = slotStartsForYmd('2026-12-06').map((slot) => slot.h * 60 + slot.m);
  assert.deepEqual(slotsFromWindows(SUGGESTED_WEEKLY_WINDOWS, 1), monday);
  assert.deepEqual(slotsFromWindows(SUGGESTED_WEEKLY_WINDOWS, 0), sunday);
});

test('weekly windows reject overlaps and accept adjacent blocks', () => {
  assert.equal(
    validateWeeklyWindows([
      { weekday: 1, startMinute: 600, endMinute: 720 },
      { weekday: 1, startMinute: 720, endMinute: 840 },
    ]),
    null
  );
  assert.match(
    validateWeeklyWindows([
      { weekday: 1, startMinute: 600, endMinute: 750 },
      { weekday: 1, startMinute: 720, endMinute: 840 },
    ]) ?? '',
    /overlap/i
  );
  assert.ok(validateWeeklyWindows([{ weekday: 1, startMinute: 605, endMinute: 660 }]));
});

test('slot ids round-trip through Yangon time', () => {
  const id = '2026-12-07T20:30:00+06:30';
  assert.equal(slotIdFromInstant(new Date(id)), id);
  assert.deepEqual(parseConsultationSlotId(id), { ymd: '2026-12-07', h: 20, m: 30 });
  assert.equal(parseConsultationSlotId('2026-12-07T20:15:00+06:30'), null);
});

test('day state follows booking, override, day block, then weekly hours', () => {
  const windows = [{ weekday: 1, startMinute: 20 * 60 + 30, endMinute: 21 * 60 + 30 }];
  const ymd = '2026-12-07';
  const states = daySlotStates({
    ymd,
    windows,
    dayBlocked: false,
    overrides: [{ minute: 21 * 60, available: false }],
    bookedMinutes: [20 * 60 + 30],
  });
  assert.deepEqual(
    states.map((slot) => [slot.minute, slot.state]),
    [
      [20 * 60 + 30, 'booked'],
      [21 * 60, 'closed'],
    ]
  );

  const blocked = daySlotStates({
    ymd,
    windows,
    dayBlocked: true,
    overrides: [{ minute: 21 * 60, available: true }],
    bookedMinutes: [],
  });
  assert.equal(blocked.find((slot) => slot.minute === 21 * 60)?.state, 'open');
  assert.equal(blocked.find((slot) => slot.minute === 20 * 60 + 30)?.state, 'closed');
});

test('toggle returns null when the next state matches the baseline', () => {
  assert.equal(
    overrideForToggle({
      minute: 1230,
      inWeekly: true,
      dayBlocked: false,
      current: 'open',
    }),
    false
  );
  assert.equal(
    overrideForToggle({
      minute: 1230,
      inWeekly: true,
      dayBlocked: false,
      current: 'closed',
    }),
    null
  );
  assert.equal(
    overrideForToggle({
      minute: 600,
      inWeekly: false,
      dayBlocked: true,
      current: 'closed',
    }),
    true
  );
});

test('admin session token rejects tampering and expiry', () => {
  const secret = 'test-session-secret-value';
  const now = Date.parse('2026-12-01T00:00:00Z');
  const token = createAdminSessionToken(OWNER, secret, now);
  assert.deepEqual(readAdminSession(token, secret, now + 1000), { uid: OWNER });
  assert.equal(readAdminSession(`${token}x`, secret, now + 1000), null);
  assert.equal(readAdminSession(token, 'another-session-secret', now + 1000), null);
  assert.equal(readAdminSession(token, secret, now + 8 * 24 * 60 * 60 * 1000), null);
});
