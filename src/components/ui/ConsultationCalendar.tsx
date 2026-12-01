'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';
import {
  formatDayButtonLabel,
  formatSlotTimeMmt,
  isSlotInPast,
  parseConsultationSlotId,
  upcomingYmdDays,
  yangonDateKey,
} from '@/lib/consultation-slots';

type ConsultationCalendarProps = {
  value: string;
  onChange: (slotId: string) => void;
  reloadToken?: number;
};

type LoadState = 'loading' | 'ready' | 'error';

function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function ConsultationCalendar({
  value,
  onChange,
  reloadToken = 0,
}: ConsultationCalendarProps) {
  const mounted = useHydrated();
  const [slotIds, setSlotIds] = useState<string[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [seenToken, setSeenToken] = useState(reloadToken);
  const [pickedYmd, setPickedYmd] = useState<string | null>(null);

  if (seenToken !== reloadToken) {
    setSeenToken(reloadToken);
    setSlotIds([]);
    setLoadState('loading');
  }

  const days = mounted ? upcomingYmdDays(42) : [];
  const today = mounted ? yangonDateKey(new Date()) : '';
  const valueYmd = /^\d{4}-\d{2}-\d{2}$/.test(value.slice(0, 10)) ? value.slice(0, 10) : '';
  const valueRef = useRef(value);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    valueRef.current = value;
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    if (!mounted) return;
    const controller = new AbortController();

    fetch('/api/consultation-slots', { signal: controller.signal, cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) throw new Error('unavailable');
        const payload = (await res.json()) as { slots?: unknown };
        const slots = Array.isArray(payload.slots)
          ? payload.slots.filter((slot): slot is string => typeof slot === 'string')
          : [];
        setSlotIds(slots);
        setLoadState('ready');
        if (valueRef.current && !slots.includes(valueRef.current)) {
          onChangeRef.current('');
        }
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setSlotIds([]);
        setLoadState('error');
      });

    return () => controller.abort();
  }, [mounted, reloadToken]);

  const slotsByDay = useMemo(() => {
    const map = new Map<string, { id: string; h: number; m: number }[]>();
    for (const id of slotIds) {
      const parsed = parseConsultationSlotId(id);
      if (!parsed || isSlotInPast(parsed.ymd, parsed.h, parsed.m)) continue;
      const list = map.get(parsed.ymd) ?? [];
      list.push({ id, h: parsed.h, m: parsed.m });
      map.set(parsed.ymd, list);
    }
    return map;
  }, [slotIds]);

  let selectedYmd = pickedYmd || valueYmd || today;
  if (mounted && loadState === 'ready' && !value && (slotsByDay.get(selectedYmd)?.length ?? 0) === 0) {
    const first = days.find((day) => (slotsByDay.get(day)?.length ?? 0) > 0);
    if (first) selectedYmd = first;
  }

  const availableSlots = slotsByDay.get(selectedYmd) ?? [];

  const handleDaySelect = (ymd: string) => {
    setPickedYmd(ymd);
    if (value && !value.startsWith(ymd)) {
      onChange('');
    }
  };

  if (!mounted || loadState === 'loading') {
    return (
      <div className="space-y-3" aria-busy="true">
        <p className="text-xs text-text-secondary">
          30-minute sessions · times shown in{' '}
          <span className="font-medium text-text-primary">Myanmar Time (MMT)</span>
        </p>
        <div className="h-24 animate-pulse rounded-lg border border-border bg-surface-secondary/50" />
        <div className="h-20 animate-pulse rounded-lg border border-border bg-surface-secondary/30" />
      </div>
    );
  }

  if (loadState === 'error') {
    return (
      <p className="rounded-lg border border-dashed border-border px-3 py-4 text-sm text-text-secondary">
        Open times could not be loaded. Refresh the page, or email us and we will
        find a time.
      </p>
    );
  }

  return (
    <div className="min-w-0 w-full space-y-3">
      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-text-secondary leading-relaxed">
          30-minute sessions ·{' '}
          <span className="font-medium text-text-primary">Myanmar Time (MMT)</span>
        </p>
        <p className="text-[10px] text-text-secondary/80 sm:hidden">Swipe dates →</p>
      </div>

      <div className="min-w-0 rounded-lg border border-border bg-surface-secondary/50 p-2">
        <div className="flex gap-2 overflow-x-auto overscroll-x-contain pb-1 snap-x snap-mandatory touch-pan-x [-webkit-overflow-scrolling:touch]">
          {days.map((ymd) => {
            const { weekday, dayNum, month } = formatDayButtonLabel(ymd);
            const selected = ymd === selectedYmd;
            const hasSlot = (slotsByDay.get(ymd)?.length ?? 0) > 0;

            return (
              <button
                key={ymd}
                type="button"
                disabled={!hasSlot}
                onClick={() => handleDaySelect(ymd)}
                className={cn(
                  'flex min-h-[3.25rem] min-w-[3.6rem] sm:min-w-[4.25rem] shrink-0 snap-center flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/30 active:scale-[0.98]',
                  selected
                    ? 'border-brand-blue bg-brand-blue-light text-brand-blue'
                    : 'border-transparent bg-white hover:border-border',
                  !hasSlot && 'cursor-not-allowed opacity-40'
                )}
              >
                <span className="text-[10px] uppercase tracking-wide text-text-secondary">
                  {weekday}
                </span>
                <span className="text-base font-semibold text-text-primary leading-tight">
                  {dayNum}
                </span>
                <span className="text-[10px] text-text-secondary">{month}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-text-primary">Available times</p>
        {availableSlots.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border px-3 py-4 text-center text-sm text-text-secondary">
            No open slots on this day. Pick another date.
          </p>
        ) : (
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-2">
            {availableSlots.map(({ id, h, m }) => {
              const selected = value === id;
              const endMin = h * 60 + m + 30;
              const endH = Math.floor(endMin / 60) % 24;
              const endM = endMin % 60;
              const label = `${formatSlotTimeMmt(h, m)} – ${formatSlotTimeMmt(endH, endM)}`;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChange(id)}
                  className={cn(
                    'min-h-[2.75rem] w-full rounded-lg border px-3 py-2.5 text-left text-xs font-medium leading-snug transition-colors sm:text-center sm:text-sm',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/30 active:scale-[0.99]',
                    selected
                      ? 'border-brand-blue bg-brand-blue text-white'
                      : 'border-border bg-white text-text-primary hover:border-brand-blue/40'
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
