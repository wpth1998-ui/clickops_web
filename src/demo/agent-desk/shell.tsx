'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  Building2,
  Calendar,
  CircleHelp,
  FileText,
  Globe,
  Inbox,
  Kanban,
  LayoutDashboard,
  Menu,
  MessageCircle,
  ScrollText,
  Search,
  Sparkles,
  UserRound,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';
import { copy } from './copy';
import { personName } from './model';
import { TEAM } from './seed';
import { resetDesk, setAssignee, setLang, useDeskState } from './store';

const NAV = [
  { href: '/demo/agent-desk', key: 'home', pro: false, icon: LayoutDashboard },
  { href: '/demo/agent-desk/inbox', key: 'inbox', pro: false, icon: Inbox },
  { href: '/demo/agent-desk/faq', key: 'faq', pro: false, icon: CircleHelp },
  { href: '/demo/agent-desk/listings', key: 'listings', pro: false, icon: Building2 },
  { href: '/demo/agent-desk/match', key: 'match', pro: false, icon: Sparkles },
  { href: '/demo/agent-desk/calendar', key: 'calendar', pro: false, icon: Calendar },
  { href: '/demo/agent-desk/crm', key: 'pipeline', pro: false, icon: Kanban },
  { href: '/demo/agent-desk/line', key: 'line', pro: true, icon: MessageCircle },
  { href: '/demo/agent-desk/owners', key: 'owners', pro: true, icon: UserRound },
  { href: '/demo/agent-desk/documents', key: 'documents', pro: true, icon: FileText },
  { href: '/demo/agent-desk/commissions', key: 'commission', pro: true, icon: Wallet },
  { href: '/demo/agent-desk/contracts', key: 'contracts', pro: true, icon: ScrollText },
  { href: '/demo/agent-desk/team', key: 'team', pro: true, icon: Users },
  { href: '/demo/agent-desk/report', key: 'report', pro: true, icon: BarChart3 },
  { href: '/demo/agent-desk/site', key: 'site', pro: true, icon: Globe },
] as const;

type NavItem = (typeof NAV)[number];

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, assignee } = useDeskState();
  const c = copy[lang];
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [query, setQuery] = useState('');
  const work = NAV.filter((item) => !item.pro);
  const pro = NAV.filter((item) => item.pro);
  const current = NAV.find((item) => item.href === pathname) ?? NAV[0];

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return NAV;
    return NAV.filter((item) => {
      const label = c.nav[item.key].toLowerCase();
      return label.includes(needle) || item.key.includes(needle);
    });
  }, [c.nav, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPalette(true);
      }
      if (event.key === 'Escape') setPalette(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const links = (items: readonly NavItem[]) =>
    items.map((item) => {
      const Icon = item.icon;
      return (
        <Link
          key={item.href}
          href={item.href}
          className={clsx('desk-navlink', pathname === item.href && 'is-active')}
          aria-current={pathname === item.href ? 'page' : undefined}
          onClick={() => setOpen(false)}
        >
          <Icon className="desk-icon" aria-hidden="true" />
          <span>{c.nav[item.key]}</span>
          {item.pro ? <span className="desk-pro">{c.pro}</span> : null}
        </Link>
      );
    });

  return (
    <div className="desk-shell">
      <button type="button" className={clsx('desk-overlay', open && 'is-open')} aria-label={c.close} onClick={() => setOpen(false)} />
      <aside className={clsx('desk-side', open && 'is-open')}>
        <Link href="/demo/agent-desk" className="desk-brand" onClick={() => setOpen(false)}>
          <span className="desk-mark" aria-hidden="true">A</span>
          <span>
            <span className="desk-brand-name">Agent Desk</span>
            <span className="desk-brand-sub">{c.brandSub}</span>
          </span>
        </Link>
        <nav className="desk-nav" aria-label="Agent Desk">
          <p className="desk-nav-label">{c.work}</p>
          {links(work)}
          <p className="desk-nav-label">{c.proGroup}</p>
          {links(pro)}
        </nav>
        <div className="desk-side-foot">
          <span>{c.sample}</span>
          <button type="button" className="desk-btn desk-btn-tiny" onClick={() => resetDesk()}>{c.reset}</button>
        </div>
      </aside>
      <div className="desk-main">
        <header className="desk-top">
          <button
            type="button"
            className="desk-btn desk-menu"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? c.close : c.menu}
          >
            {open ? <X className="desk-icon" /> : <Menu className="desk-icon" />}
          </button>
          <div className="desk-crumb">
            <span>Agent Desk</span>
            <span>/</span>
            <strong>{c.nav[current.key]}</strong>
          </div>
          <button type="button" className="desk-search" onClick={() => { setQuery(''); setPalette(true); }}>
            <Search className="desk-icon" aria-hidden="true" />
            <span>{c.palette}</span>
            <span className="desk-kbd">Ctrl K</span>
          </button>
          <label>
            <span className="sr-only">{c.agent}</span>
            <select className="desk-select" value={assignee} onChange={(event) => setAssignee(event.target.value)}>
              <option value="all">{c.allAgents}</option>
              {TEAM.map((member) => (
                <option key={member.id} value={member.id}>{personName(member, lang)}</option>
              ))}
            </select>
          </label>
          <div className="desk-lang" role="group" aria-label={c.langLabel}>
            <button type="button" className={lang === 'en' ? 'is-on' : undefined} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            <button type="button" className={lang === 'my' ? 'is-on' : undefined} aria-pressed={lang === 'my'} onClick={() => setLang('my')}>မြန်မာ</button>
          </div>
        </header>
        <main id="main-content" className="desk-content">{children}</main>
      </div>
      {palette ? (
        <div className="desk-palette-back" onClick={() => setPalette(false)}>
          <div className="desk-palette" role="dialog" aria-modal="true" aria-label={c.palette} onClick={(event) => event.stopPropagation()}>
            <input
              autoFocus
              value={query}
              placeholder={c.palette}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && results[0]) {
                  router.push(results[0].href);
                  setPalette(false);
                  setOpen(false);
                }
              }}
            />
            {results.length === 0 ? <p className="desk-empty" style={{ padding: 12 }}>{c.paletteEmpty}</p> : null}
            {results.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.href}
                  type="button"
                  className="desk-palette-item"
                  onClick={() => {
                    router.push(item.href);
                    setPalette(false);
                    setOpen(false);
                  }}
                >
                  <Icon className="desk-icon" aria-hidden="true" />
                  <span>{c.nav[item.key]}</span>
                  {item.pro ? <span className="desk-pro">{c.pro}</span> : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
