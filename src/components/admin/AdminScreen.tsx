'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import {
  daySlotStates,
  overrideForToggle,
} from '@/lib/availability-rules';
import type { AvailabilitySnapshot, BookingRecord } from '@/lib/booking-types';
import {
  formatDayButtonLabel,
  formatMinuteOfDay,
  formatSlotTimeMmt,
  isSlotInPast,
  parseConsultationSlotId,
  yangonWeekdayIndex,
} from '@/lib/consultation-slots';
import {
  SUGGESTED_WEEKLY_WINDOWS,
  halfHourOptions,
  slotsFromWindows,
  validateWeeklyWindows,
  type WeeklyWindow,
} from '@/lib/weekly-windows';

const fieldClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-base text-text-primary focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 sm:text-sm';

const WEEKDAYS = [
  { index: 1, label: 'Monday' },
  { index: 2, label: 'Tuesday' },
  { index: 3, label: 'Wednesday' },
  { index: 4, label: 'Thursday' },
  { index: 5, label: 'Friday' },
  { index: 6, label: 'Saturday' },
  { index: 0, label: 'Sunday' },
];

type Phase = 'loading' | 'signedOut' | 'ready';

export function AdminScreen() {
  const [phase, setPhase] = useState<Phase>('loading');
  const [snapshot, setSnapshot] = useState<AvailabilitySnapshot | null>(null);
  const [banner, setBanner] = useState<string | null>(null);

  const load = useCallback(async () => {
    const session = await fetch('/api/admin/session', { cache: 'no-store' });
    if (session.status === 401) {
      setSnapshot(null);
      setPhase('signedOut');
      return;
    }
    if (!session.ok) {
      const payload = (await session.json().catch(() => null)) as { error?: string } | null;
      setBanner(payload?.error ?? 'Admin is unavailable.');
      setSnapshot(null);
      setPhase('signedOut');
      return;
    }

    const res = await fetch('/api/admin/availability', { cache: 'no-store' });
    const payload = (await res.json().catch(() => null)) as
      | (AvailabilitySnapshot & { error?: string })
      | null;
    if (res.status === 401) {
      setSnapshot(null);
      setPhase('signedOut');
      return;
    }
    if (!res.ok || !payload || !Array.isArray(payload.days)) {
      setBanner(payload?.error ?? 'Availability could not be loaded.');
      setPhase('signedOut');
      return;
    }
    setBanner(null);
    setSnapshot(payload);
    setPhase('ready');
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/session', { cache: 'no-store' })
      .then(async (session) => {
        if (cancelled) return;
        if (session.status === 401) {
          setSnapshot(null);
          setPhase('signedOut');
          return;
        }
        if (!session.ok) {
          const payload = (await session.json().catch(() => null)) as { error?: string } | null;
          setBanner(payload?.error ?? 'Admin is unavailable.');
          setSnapshot(null);
          setPhase('signedOut');
          return;
        }
        const res = await fetch('/api/admin/availability', { cache: 'no-store' });
        if (cancelled) return;
        const payload = (await res.json().catch(() => null)) as
          | (AvailabilitySnapshot & { error?: string })
          | null;
        if (res.status === 401) {
          setSnapshot(null);
          setPhase('signedOut');
          return;
        }
        if (!res.ok || !payload || !Array.isArray(payload.days)) {
          setBanner(payload?.error ?? 'Availability could not be loaded.');
          setPhase('signedOut');
          return;
        }
        setBanner(null);
        setSnapshot(payload);
        setPhase('ready');
      })
      .catch(() => {
        if (!cancelled) {
          setBanner('Availability could not be loaded.');
          setPhase('signedOut');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function signOut() {
    await fetch('/api/admin/logout', { method: 'POST' });
    setSnapshot(null);
    setPhase('signedOut');
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Logo />
            <p className="truncate text-sm font-medium text-text-primary">Availability</p>
          </div>
          {phase === 'ready' ? (
            <Button type="button" variant="secondary" size="sm" onClick={() => void signOut()}>
              Sign out
            </Button>
          ) : null}
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        {phase === 'loading' ? (
          <p className="text-sm text-text-secondary">Loading…</p>
        ) : null}
        {phase === 'signedOut' ? (
          <LoginForm
            banner={banner}
            onSuccess={() => {
              setBanner(null);
              void load();
            }}
          />
        ) : null}
        {phase === 'ready' && snapshot ? (
          <AvailabilityEditor
            snapshot={snapshot}
            onReload={load}
            onUnauthorized={() => {
              setSnapshot(null);
              setPhase('signedOut');
            }}
          />
        ) : null}
      </main>
    </div>
  );
}

function LoginForm({
  banner,
  onSuccess,
}: {
  banner: string | null;
  onSuccess: () => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const payload = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        setError(payload?.error ?? 'Sign-in failed.');
        return;
      }
      onSuccess();
    } catch {
      setError('Sign-in failed. Check your connection and try again.');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-xl border border-border bg-white p-5 sm:p-6"
      >
        <div>
          <h1 className="text-md-lg font-semibold text-text-primary">Owner sign-in</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Use the same email and password as the CEO dashboard. There is no public
            registration.
          </p>
        </div>
        {banner ? <Notice>{banner}</Notice> : null}
        {error ? <Notice tone="danger">{error}</Notice> : null}
        <label className="block text-sm font-medium text-text-primary">
          Email
          <input
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={cn(fieldClass, 'mt-1.5')}
          />
        </label>
        <label className="block text-sm font-medium text-text-primary">
          Password
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={cn(fieldClass, 'mt-1.5')}
          />
        </label>
        <Button type="submit" variant="primary" className="w-full" loading={pending} disabled={pending}>
          Sign in
        </Button>
      </form>
    </div>
  );
}

function AvailabilityEditor({
  snapshot,
  onReload,
  onUnauthorized,
}: {
  snapshot: AvailabilitySnapshot;
  onReload: () => Promise<void>;
  onUnauthorized: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<string | null>(null);

  async function send(url: string, method: string, body?: unknown) {
    setError(null);
    const res = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 401) {
      onUnauthorized();
      return false;
    }
    if (!res.ok) {
      const payload = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(payload?.error ?? 'That change could not be saved.');
      return false;
    }
    await onReload();
    return true;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-md-lg font-semibold tracking-tight text-text-primary">
          Consultation hours
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-text-secondary">
          The public form only lists times you mark open. A booked time closes
          immediately. All times are Myanmar Time, in 30-minute sessions.
        </p>
      </div>
      {error ? <Notice tone="danger">{error}</Notice> : null}
      <WeeklyHours
        published={snapshot.weeklyWindows}
        pending={pending === 'weekly'}
        onSave={async (windows) => {
          setPending('weekly');
          try {
            await send('/api/admin/weekly', 'PUT', { windows });
          } finally {
            setPending(null);
          }
        }}
      />
      <DaySchedule
        snapshot={snapshot}
        pending={pending}
        onDayBlock={async (date, blocked) => {
          setPending(`day:${date}`);
          try {
            await send('/api/admin/day-block', 'POST', { date, blocked });
          } finally {
            setPending(null);
          }
        }}
        onSlot={async (slotId, available) => {
          setPending(`slot:${slotId}`);
          try {
            await send('/api/admin/slot', 'POST', { slotId, available });
          } finally {
            setPending(null);
          }
        }}
      />
      <BookingList
        bookings={snapshot.recentBookings}
        pendingId={pending?.startsWith('booking:') ? pending.slice('booking:'.length) : null}
        onCancel={async (id) => {
          if (!window.confirm('Cancel this booking and reopen the slot? The visitor is not emailed.')) {
            return;
          }
          setPending(`booking:${id}`);
          try {
            await send('/api/admin/bookings/cancel', 'POST', { id });
          } finally {
            setPending(null);
          }
        }}
      />
    </div>
  );
}

function WeeklyHours({
  published,
  pending,
  onSave,
}: {
  published: WeeklyWindow[];
  pending: boolean;
  onSave: (windows: WeeklyWindow[]) => Promise<void>;
}) {
  const publishedKey = JSON.stringify(published);
  const [windows, setWindows] = useState(published);
  const [seenKey, setSeenKey] = useState(publishedKey);
  if (seenKey !== publishedKey) {
    setSeenKey(publishedKey);
    setWindows(published);
  }

  const problem = validateWeeklyWindows(windows);
  const dirty = JSON.stringify(windows) !== publishedKey;

  function update(index: number, patch: Partial<WeeklyWindow>) {
    setWindows((current) =>
      current.map((window, itemIndex) => (itemIndex === index ? { ...window, ...patch } : window))
    );
  }

  return (
    <section className="rounded-xl border border-border bg-white p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-text-primary">Weekly hours</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Repeats every week. The end time is not itself a start time.
          </p>
        </div>
        <button
          type="button"
          className="self-start text-sm font-medium text-brand-blue hover:underline"
          onClick={() => setWindows(SUGGESTED_WEEKLY_WINDOWS)}
        >
          Fill previous fixed hours
        </button>
      </div>

      {published.length === 0 ? (
        <p className="mt-3 text-sm text-text-secondary">
          Nothing is published yet, so the public form has no repeating times.
        </p>
      ) : null}

      <div className="mt-4 space-y-5">
        {WEEKDAYS.map((day) => {
          const rows = windows
            .map((window, index) => ({ window, index }))
            .filter((item) => item.window.weekday === day.index);
          return (
            <div key={day.index} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
              <div className="mb-2 flex items-center justify-between gap-3">
                <h3 className="text-sm font-medium text-text-primary">{day.label}</h3>
                <button
                  type="button"
                  className="text-sm text-brand-blue hover:underline"
                  onClick={() => {
                    const next = nextWindow(day.index, windows);
                    if (!next) return;
                    setWindows((current) => [...current, next]);
                  }}
                >
                  Add hours
                </button>
              </div>
              {rows.length === 0 ? (
                <p className="text-sm text-text-secondary">Closed</p>
              ) : (
                <ul className="space-y-2">
                  {rows.map(({ window, index }) => (
                    <li key={`${day.index}-${index}`} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <TimeSelect
                        legend="Start"
                        value={window.startMinute}
                        options={halfHourOptions(false)}
                        onChange={(startMinute) => {
                          const endMinute =
                            window.endMinute <= startMinute ? startMinute + 30 : window.endMinute;
                          update(index, { startMinute, endMinute });
                        }}
                      />
                      <span className="hidden text-sm text-text-secondary sm:inline">to</span>
                      <TimeSelect
                        legend="End"
                        value={window.endMinute}
                        options={halfHourOptions(true).filter((minute) => minute > window.startMinute)}
                        onChange={(endMinute) => update(index, { endMinute })}
                      />
                      <button
                        type="button"
                        className="self-start text-sm text-text-secondary hover:text-text-primary sm:ml-auto"
                        onClick={() =>
                          setWindows((current) => current.filter((_, itemIndex) => itemIndex !== index))
                        }
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {problem ? <p className="mt-4 text-sm text-red-600">{problem}</p> : null}
      <div className="mt-4">
        <Button
          type="button"
          variant="primary"
          disabled={!dirty || Boolean(problem) || pending}
          loading={pending}
          onClick={() => void onSave(windows)}
        >
          Save weekly hours
        </Button>
      </div>
    </section>
  );
}

function DaySchedule({
  snapshot,
  pending,
  onDayBlock,
  onSlot,
}: {
  snapshot: AvailabilitySnapshot;
  pending: string | null;
  onDayBlock: (date: string, blocked: boolean) => Promise<void>;
  onSlot: (slotId: string, available: boolean | null) => Promise<void>;
}) {
  const [selectedYmd, setSelectedYmd] = useState(snapshot.days[0] ?? '');
  const [extraMinute, setExtraMinute] = useState(10 * 60);

  const blocked = snapshot.dayBlocks.includes(selectedYmd);
  const weekday = yangonWeekdayIndex(selectedYmd);
  const weeklyMinutes = new Set(slotsFromWindows(snapshot.weeklyWindows, weekday));
  const bookedMinutes = snapshot.calendarBookings
    .filter((booking) => booking.slotId.startsWith(selectedYmd))
    .map((booking) => {
      const parsed = parseConsultationSlotId(booking.slotId);
      return parsed ? parsed.h * 60 + parsed.m : -1;
    })
    .filter((minute) => minute >= 0);
  const overrides = snapshot.overrides
    .filter((item) => item.slotId.startsWith(selectedYmd))
    .flatMap((item) => {
      const parsed = parseConsultationSlotId(item.slotId);
      return parsed ? [{ minute: parsed.h * 60 + parsed.m, available: item.available }] : [];
    });

  const rows = daySlotStates({
    ymd: selectedYmd,
    windows: snapshot.weeklyWindows,
    dayBlocked: blocked,
    overrides,
    bookedMinutes,
  });

  const listed = new Set(rows.map((row) => row.minute));
  const addable = halfHourOptions(false).filter((minute) => {
    if (listed.has(minute)) return false;
    return !isSlotInPast(selectedYmd, Math.floor(minute / 60), minute % 60);
  });

  return (
    <section className="rounded-xl border border-border bg-white p-4 sm:p-6">
      <h2 className="text-base font-semibold text-text-primary">Dates</h2>
      <p className="mt-1 text-sm text-text-secondary">
        Close a whole day, or open and close individual times. Closing a day
        clears one-off changes for that date. Booked times stay closed until
        you cancel the booking.
      </p>

      <div className="mt-4 min-w-0 rounded-lg border border-border bg-surface-secondary/50 p-2">
        <div className="flex gap-2 overflow-x-auto pb-1 snap-x snap-mandatory">
          {snapshot.days.map((ymd) => {
            const { weekday: label, dayNum, month } = formatDayButtonLabel(ymd);
            const selected = ymd === selectedYmd;
            const closed = snapshot.dayBlocks.includes(ymd);
            return (
              <button
                key={ymd}
                type="button"
                onClick={() => setSelectedYmd(ymd)}
                className={cn(
                  'flex min-h-[3.25rem] min-w-[3.6rem] shrink-0 snap-center flex-col items-center justify-center rounded-lg border px-2 py-2',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/30',
                  selected
                    ? 'border-brand-blue bg-brand-blue-light text-brand-blue'
                    : 'border-transparent bg-white'
                )}
              >
                <span className="text-[10px] uppercase tracking-wide text-text-secondary">{label}</span>
                <span className="text-base font-semibold leading-tight text-text-primary">{dayNum}</span>
                <span className="text-[10px] text-text-secondary">
                  {month}
                  {closed ? ' · closed' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-text-primary">
          {selectedYmd ? formatDayButtonLabel(selectedYmd).weekday : ''} {selectedYmd}
        </p>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={!selectedYmd || pending === `day:${selectedYmd}`}
          loading={pending === `day:${selectedYmd}`}
          onClick={() => void onDayBlock(selectedYmd, !blocked)}
        >
          {blocked ? 'Reopen this day' : 'Close this day'}
        </Button>
      </div>
      {blocked ? (
        <p className="mt-2 text-sm text-text-secondary">
          This day is closed. Turning one time on reopens only that time.
        </p>
      ) : null}

      <ul className="mt-4 space-y-2">
        {rows.length === 0 ? (
          <li className="rounded-lg border border-dashed border-border px-3 py-4 text-sm text-text-secondary">
            No times on this day yet. Add one below, or set weekly hours.
          </li>
        ) : (
          rows.map((row) => {
            const end = row.minute + 30;
            const label = `${formatSlotTimeMmt(Math.floor(row.minute / 60), row.minute % 60)} – ${
              end === 1440
                ? '12:00 AM'
                : formatSlotTimeMmt(Math.floor(end / 60) % 24, end % 60)
            }`;
            const saving = pending === `slot:${row.slotId}`;
            return (
              <li
                key={row.slotId}
                className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary">{label}</p>
                  <p className="text-xs text-text-secondary">{stateLabel(row.state)}</p>
                </div>
                {row.state === 'booked' || row.state === 'passed' ? (
                  <span className="shrink-0 text-xs font-medium text-text-secondary">
                    {row.state === 'booked' ? 'Booked' : 'Passed'}
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={Boolean(pending) || saving}
                    aria-pressed={row.state === 'open'}
                    onClick={() => {
                      const next = overrideForToggle({
                        minute: row.minute,
                        inWeekly: weeklyMinutes.has(row.minute),
                        dayBlocked: blocked,
                        current: row.state === 'open' ? 'open' : 'closed',
                      });
                      void onSlot(row.slotId, next);
                    }}
                    className={cn(
                      'shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/30',
                      row.state === 'open'
                        ? 'border-brand-blue bg-brand-blue-light text-brand-blue'
                        : 'border-border bg-white text-text-secondary'
                    )}
                  >
                    {saving ? 'Saving…' : row.state === 'open' ? 'Open' : 'Closed'}
                  </button>
                )}
              </li>
            );
          })
        )}
      </ul>

      {addable.length > 0 ? (
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end">
          <label className="block min-w-0 flex-1 text-sm font-medium text-text-primary">
            Add a one-off time
            <select
              value={addable.includes(extraMinute) ? extraMinute : addable[0]}
              onChange={(event) => setExtraMinute(Number(event.target.value))}
              className={cn(fieldClass, 'mt-1.5')}
            >
              {addable.map((minute) => (
                <option key={minute} value={minute}>
                  {formatMinuteOfDay(minute)}
                </option>
              ))}
            </select>
          </label>
          <Button
            type="button"
            variant="secondary"
            disabled={Boolean(pending)}
            onClick={() => {
              const minute = addable.includes(extraMinute) ? extraMinute : addable[0];
              const hour = Math.floor(minute / 60);
              const mins = minute % 60;
              const slotId = `${selectedYmd}T${String(hour).padStart(2, '0')}:${String(mins).padStart(2, '0')}:00+06:30`;
              void onSlot(slotId, true);
            }}
          >
            Open this time
          </Button>
        </div>
      ) : null}
    </section>
  );
}

function BookingList({
  bookings,
  pendingId,
  onCancel,
}: {
  bookings: BookingRecord[];
  pendingId: string | null;
  onCancel: (id: string) => Promise<void>;
}) {
  return (
    <section className="rounded-xl border border-border bg-white p-4 sm:p-6">
      <h2 className="text-base font-semibold text-text-primary">Recent bookings</h2>
      <p className="mt-1 text-sm text-text-secondary">
        The same rows are in the CEO dashboard table consultation_bookings.
      </p>
      {bookings.length === 0 ? (
        <p className="mt-4 text-sm text-text-secondary">No bookings yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {bookings.map((booking) => (
            <li key={booking.id} className="rounded-lg border border-border p-3 sm:p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-text-primary">{booking.name}</p>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[11px] font-medium',
                        booking.status === 'confirmed'
                          ? 'bg-brand-blue-light text-brand-blue'
                          : 'bg-surface-secondary text-text-secondary'
                      )}
                    >
                      {booking.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-text-primary">{booking.slotLabel}</p>
                  <p className="mt-1 text-sm text-text-secondary">
                    <a className="text-brand-blue hover:underline" href={`mailto:${booking.email}`}>
                      {booking.email}
                    </a>
                    {' · '}
                    <a className="hover:underline" href={`tel:${booking.phone}`}>
                      {booking.phone}
                    </a>
                  </p>
                  <p className="mt-1 text-sm text-text-secondary">
                    {booking.company || 'No company'} · {booking.service}
                    {booking.budget ? ` · ${booking.budget}` : ''}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-text-primary">{booking.message}</p>
                  <p className="mt-2 text-xs text-text-secondary">
                    Received {new Date(booking.createdAt).toLocaleString()}
                  </p>
                </div>
                {booking.status === 'confirmed' ? (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={pendingId === booking.id}
                    loading={pendingId === booking.id}
                    onClick={() => void onCancel(booking.id)}
                  >
                    Cancel booking
                  </Button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function TimeSelect({
  legend,
  value,
  options,
  onChange,
}: {
  legend: string;
  value: number;
  options: number[];
  onChange: (minute: number) => void;
}) {
  const selected = options.includes(value) ? value : options[0];
  return (
    <label className="block min-w-0 flex-1 text-xs text-text-secondary">
      <span className="mb-1 block sm:sr-only">{legend}</span>
      <select
        aria-label={legend}
        value={selected}
        onChange={(event) => onChange(Number(event.target.value))}
        className={fieldClass}
      >
        {options.map((minute) => (
          <option key={minute} value={minute}>
            {formatMinuteOfDay(minute)}
          </option>
        ))}
      </select>
    </label>
  );
}

function Notice({
  children,
  tone = 'neutral',
}: {
  children: string;
  tone?: 'neutral' | 'danger';
}) {
  return (
    <p
      role={tone === 'danger' ? 'alert' : undefined}
      className={cn(
        'rounded-lg border px-3 py-2.5 text-sm',
        tone === 'danger'
          ? 'border-red-200 bg-red-50 text-red-700'
          : 'border-border bg-surface-secondary text-text-secondary'
      )}
    >
      {children}
    </p>
  );
}

function stateLabel(state: 'open' | 'closed' | 'booked' | 'passed'): string {
  if (state === 'open') return 'Offered on the public form';
  if (state === 'closed') return 'Hidden from the public form';
  if (state === 'booked') return 'Held by a booking';
  return 'Already started';
}

function nextWindow(weekday: number, existing: WeeklyWindow[]): WeeklyWindow | null {
  for (let start = 9 * 60; start <= 23 * 60 + 30; start += 30) {
    const candidate = { weekday, startMinute: start, endMinute: Math.min(start + 60, 1440) };
    if (candidate.endMinute < candidate.startMinute + 30) continue;
    if (!validateWeeklyWindows([...existing, candidate])) return candidate;
  }
  return null;
}
