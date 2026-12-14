'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { copy } from './copy';
import { personName } from './model';
import { TEAM } from './seed';
import { resetDesk, setAssignee, setLang, useDeskState } from './store';

const NAV = [
  { href: '/demo/agent-desk', key: 'home', pro: false },
  { href: '/demo/agent-desk/inbox', key: 'inbox', pro: false },
  { href: '/demo/agent-desk/faq', key: 'faq', pro: false },
  { href: '/demo/agent-desk/listings', key: 'listings', pro: false },
  { href: '/demo/agent-desk/match', key: 'match', pro: false },
  { href: '/demo/agent-desk/calendar', key: 'calendar', pro: false },
  { href: '/demo/agent-desk/crm', key: 'pipeline', pro: false },
  { href: '/demo/agent-desk/line', key: 'line', pro: true },
  { href: '/demo/agent-desk/owners', key: 'owners', pro: true },
  { href: '/demo/agent-desk/documents', key: 'documents', pro: true },
  { href: '/demo/agent-desk/commissions', key: 'commission', pro: true },
  { href: '/demo/agent-desk/contracts', key: 'contracts', pro: true },
  { href: '/demo/agent-desk/team', key: 'team', pro: true },
  { href: '/demo/agent-desk/report', key: 'report', pro: true },
  { href: '/demo/agent-desk/site', key: 'site', pro: true },
] as const;

type NavItem = (typeof NAV)[number];

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, assignee } = useDeskState();
  const c = copy[lang];
  const [open, setOpen] = useState(false);
  const work = NAV.filter((item) => !item.pro);
  const pro = NAV.filter((item) => item.pro);

  const links = (items: readonly NavItem[]) =>
    items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className={clsx('desk-navlink', pathname === item.href && 'is-active')}
        aria-current={pathname === item.href ? 'page' : undefined}
        onClick={() => setOpen(false)}
      >
        <span>{c.nav[item.key]}</span>
        {item.pro ? <span className="desk-pro">{c.pro}</span> : null}
      </Link>
    ));

  return (
    <div className="desk-shell">
      <button
        type="button"
        className={clsx('desk-overlay', open && 'is-open')}
        aria-label={c.close}
        onClick={() => setOpen(false)}
      />
      <aside className={clsx('desk-side', open && 'is-open')}>
        <Link href="/demo/agent-desk" className="desk-brand" onClick={() => setOpen(false)}>
          <span className="desk-mark" aria-hidden="true">
            မ
          </span>
          <span>
            <span className="desk-brand-name">{c.brand}</span>
            <span className="desk-brand-sub">{c.brandSub}</span>
          </span>
        </Link>
        <nav className="desk-nav" aria-label={c.brand}>
          <p className="desk-nav-label">{c.work}</p>
          {links(work)}
          <p className="desk-nav-label">{c.proGroup}</p>
          {links(pro)}
        </nav>
        <div className="desk-side-foot">
          <span>{c.sample}</span>
          <button type="button" className="desk-btn desk-btn-tiny desk-btn-quiet" onClick={() => resetDesk()}>
            {c.reset}
          </button>
        </div>
      </aside>
      <div className="desk-main">
        <header className="desk-top">
          <button
            type="button"
            className="desk-btn desk-btn-quiet desk-menu"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? c.close : c.menu}
          >
            {open ? <X className="desk-icon" aria-hidden="true" /> : <Menu className="desk-icon" aria-hidden="true" />}
          </button>
          <label>
            <span className="sr-only">{c.agent}</span>
            <select className="desk-select" value={assignee} onChange={(event) => setAssignee(event.target.value)}>
              <option value="all">{c.allAgents}</option>
              {TEAM.map((member) => (
                <option key={member.id} value={member.id}>
                  {personName(member, lang)}
                </option>
              ))}
            </select>
          </label>
          <div className="desk-lang" role="group" aria-label={c.langLabel}>
            <button type="button" className={lang === 'en' ? 'is-on' : undefined} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
              EN
            </button>
            <button type="button" className={lang === 'my' ? 'is-on' : undefined} aria-pressed={lang === 'my'} onClick={() => setLang('my')}>
              မြန်မာ
            </button>
          </div>
        </header>
        <main id="main-content" className="desk-content">
          {children}
        </main>
      </div>
    </div>
  );
}
