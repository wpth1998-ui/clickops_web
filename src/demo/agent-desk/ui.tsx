'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { clsx } from 'clsx';
import { copy } from './copy';
import { personName, type Lang, type ListingStatus } from './model';
import { TEAM } from './seed';
import { setAssignee, useDeskState } from './store';

export function useCopy() {
  const { lang } = useDeskState();
  return copy[lang];
}

export function useLang(): Lang {
  return useDeskState().lang;
}

export function RowMenu({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  return (
    <div className="desk-pop" ref={ref}>
      <button
        type="button"
        className="desk-btn desk-btn-tiny desk-more"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((value) => !value)}
      >
        ⋯
      </button>
      {open ? (
        <div className="desk-pop-panel" role="menu">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function ProBadge() {
  const c = useCopy();
  return <span className="desk-pro">{c.pro}</span>;
}

export function CopyButton({ text, label, copied }: { text: string; label: string; copied: string }) {
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      className="desk-btn desk-btn-quiet"
      onClick={() => {
        const finish = () => {
          setDone(true);
          window.setTimeout(() => setDone(false), 1800);
        };
        const fallback = () => {
          const area = document.createElement('textarea');
          area.value = text;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.left = '-9999px';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          area.remove();
        };
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(text).then(finish).catch(() => {
            fallback();
            finish();
          });
          return;
        }
        fallback();
        finish();
      }}
    >
      <span aria-live="polite">{done ? copied : label}</span>
    </button>
  );
}

export function ListingPhoto({ src, alt }: { src: string; alt: string; priority?: boolean }) {
  return <Image src={src} alt={alt} width={40} height={40} quality={75} className="desk-thumb" />;
}

export function StatusPill({ status }: { status: ListingStatus }) {
  const c = useCopy();
  const label = status === 'available' ? c.available : status === 'rented' ? c.rented : c.sold;
  const tone = status === 'available' ? 'is-green' : status === 'rented' ? 'is-amber' : 'is-red';
  return (
    <span className="desk-status">
      <i className={clsx('desk-dot', tone)} aria-hidden="true" />
      {label}
    </span>
  );
}

export function PageHead({
  title,
  lede,
  pro = false,
}: {
  kicker?: string;
  title: string;
  lede?: string;
  pro?: boolean;
}) {
  return (
    <header className="desk-page-head">
      <div>
        <h1 className="desk-h1">
          {title} {pro ? <ProBadge /> : null}
        </h1>
        {lede ? <p className="desk-lede">{lede}</p> : null}
      </div>
    </header>
  );
}

export function FilterNote() {
  const { assignee, lang } = useDeskState();
  const c = useCopy();
  if (assignee === 'all') return null;
  const member = TEAM.find((item) => item.id === assignee);
  if (!member) return null;
  return (
    <p className="desk-filter-note">
      <span>
        {c.showing} {personName(member, lang)}
      </span>
      <button type="button" className="desk-btn desk-btn-tiny desk-btn-quiet" onClick={() => setAssignee('all')}>
        {c.clearFilter}
      </button>
    </p>
  );
}
