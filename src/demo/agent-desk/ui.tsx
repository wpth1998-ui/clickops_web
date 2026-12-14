'use client';

import { useState } from 'react';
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

export function ListingPhoto({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="desk-photo">
      <Image src={src} alt={alt} fill sizes="(max-width: 720px) 100vw, 33vw" quality={75} priority={priority} />
    </div>
  );
}

export function StatusPill({ status }: { status: ListingStatus }) {
  const c = useCopy();
  const label = status === 'available' ? c.available : status === 'rented' ? c.rented : c.sold;
  return <span className={clsx('desk-pill', `is-${status}`)}>{label}</span>;
}

export function PageHead({
  kicker,
  title,
  lede,
  pro = false,
}: {
  kicker: string;
  title: string;
  lede: string;
  pro?: boolean;
}) {
  return (
    <header className="desk-page-head desk-rise">
      <p className="desk-kicker">
        {kicker}
        {pro ? <ProBadge /> : null}
      </p>
      <h1 className="desk-h1">{title}</h1>
      <p className="desk-lede">{lede}</p>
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
