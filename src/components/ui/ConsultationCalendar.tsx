'use client';

import { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import {
  consultationSlotId,
  formatDayButtonLabel,
  formatSlotTimeMmt,
  isSlotInPast,
  slotStartsForYmd,
  upcomingYmdDays,
  yangonDateKey,
} from '@/lib/consultation-slots';

type ConsultationCalendarProps = {
  value: string;
  onChange: (slotId: string) => void;
  error?: string;
};

export function ConsultationCalendar({
  value,
  onChange,
  error,
}: ConsultationCalendarProps) {
  const [mounted, setMounted] = useState(false);
  const [days, setDays] = useState<string[]>([]);
  const [selectedYmd, setSelectedYmd] = useState(() => {
    if (value) {
      const ymd = value.slice(0, 10);
      if (/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return ymd;
    }
    return '';
  });

  useEffect(() => {
    const todayYmd = yangonDateKey(new Date());
    setDays(upcomingYmdDays(42));
    setSelectedYmd((current) => {
      if (current) return current;
      if (value) {
        const ymd = value.slice(0, 10);
        if (/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return ymd;
      }
      return todayYmd;
    });
    setMounted(true);
  }, [value]);

  const availableSlots = useMemo(() => {
    if (!mounted || !selectedYmd) return [];
    return slotStartsForYmd(selectedYmd).filter(
      ({ h, m }) => !isSlotInPast(selectedYmd, h, m)
    );
  }, [mounted, selectedYmd]);

  const handleDaySelect = (ymd: string) => {
    setSelectedYmd(ymd);
    if (value && !value.startsWith(ymd)) {
      onChange('');
    }
  };

  if (!mounted) {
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
        <div
          className="flex gap-2 overflow-x-auto overscroll-x-contain pb-1 snap-x snap-mandatory touch-pan-x [-webkit-overflow-scrolling:touch]"
        >
          {days.map((ymd) => {
            const { weekday, dayNum, month } = formatDayButtonLabel(ymd);
            const selected = ymd === selectedYmd;
            const hasFutureSlot = slotStartsForYmd(ymd).some(
              ({ h, m }) => !isSlotInPast(ymd, h, m)
            );

            return (
              <button
                key={ymd}
                type="button"
                disabled={!hasFutureSlot}
                onClick={() => handleDaySelect(ymd)}
                className={cn(
                  'flex min-h-[3.25rem] min-w-[3.6rem] sm:min-w-[4.25rem] shrink-0 snap-center flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/30 active:scale-[0.98]',
                  selected
                    ? 'border-brand-blue bg-brand-blue-light text-brand-blue'
                    : 'border-transparent bg-white hover:border-border',
                  !hasFutureSlot && 'cursor-not-allowed opacity-40'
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
            {availableSlots.map(({ h, m }) => {
              const id = consultationSlotId(selectedYmd, h, m);
              const selected = value === id;
              const endMin = h * 60 + m + 30;
              const endH = Math.floor(endMin / 60);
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

      {error ? (
        <p className="text-xs text-red-500" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
