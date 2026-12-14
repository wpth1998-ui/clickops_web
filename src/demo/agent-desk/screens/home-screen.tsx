'use client';

import Link from 'next/link';
import {
  DEMO_DAY,
  clock,
  dayKey,
  daysUntil,
  formatDay,
  formatWeekday,
  isStale,
  personName,
  windowOpen,
} from '../model';
import { isDue, openLead } from '../logic';
import { useScope } from '../scope';
import { TEAM } from '../seed';
import { PageHead, useCopy, useLang } from '../ui';

export function HomeScreen() {
  const { state, leads, listings, appointments, ownerChecks, contracts } = useScope();
  const lang = useLang();
  const c = useCopy();
  const name = (id: string) => {
    const lead = state.leads.find((item) => item.id === id);
    return lead ? personName(lead, lang) : '';
  };
  const homeName = (id: string) => {
    const listing = state.listings.find((item) => item.id === id);
    if (!listing) return '';
    return listing.nameEn;
  };

  const open = leads.filter(openLead);
  const manual = open.filter((lead) => !windowOpen(lead.lastInbound));
  const viewings = appointments
    .filter((item) => dayKey(item.at) === DEMO_DAY)
    .sort((a, b) => a.at.localeCompare(b.at));
  const viewingIds = new Set(viewings.map((item) => item.leadId));
  const follows = open
    .filter((lead) => isDue(lead.followUp) && !viewingIds.has(lead.id))
    .sort((a, b) => (a.followUp ?? '').localeCompare(b.followUp ?? ''));
  const owners = ownerChecks.filter((item) => item.answer === 'pending');
  const dueContracts = contracts
    .map((item) => ({ item, days: daysUntil(item.ends) }))
    .filter((item) => item.days >= 0 && item.days <= 30)
    .sort((a, b) => a.days - b.days);

  const rows = [
    ...viewings.map((item) => ({
      id: item.id,
      href: '/demo/agent-desk/calendar',
      time: clock(item.at),
      name: name(item.leadId),
      detail: homeName(item.listingId),
      kind: c.home.viewing,
    })),
    ...follows.map((lead) => ({
      id: lead.id,
      href: '/demo/agent-desk/crm',
      time: lead.followUp && lead.followUp < DEMO_DAY ? c.overdue : c.due,
      name: personName(lead, lang),
      detail: c.home.follow,
      kind: c.home.follow,
    })),
    ...owners.map((item) => ({
      id: item.id,
      href: '/demo/agent-desk/owners',
      time: c.pending,
      name: homeName(item.listingId),
      detail: TEAM.find((member) => member.id === item.agentId)
        ? personName(TEAM.find((member) => member.id === item.agentId)!, lang)
        : '',
      kind: c.home.owner,
    })),
    ...dueContracts.slice(0, 2).map(({ item, days }) => ({
      id: item.id,
      href: '/demo/agent-desk/contracts',
      time: c.home.dueIn.replace('{n}', String(days)),
      name: lang === 'my' ? item.partyMy : item.partyEn,
      detail: `${homeName(item.listingId)} · ${c.home.contractEnds}`,
      kind: c.home.contract,
    })),
  ].slice(0, 8);

  const kpis = [
    { label: c.home.open, value: open.length, hint: c.home.openHint },
    { label: c.home.viewings, value: viewings.length, hint: c.home.viewingsHint },
    { label: c.home.homes, value: listings.filter((item) => item.status === 'available').length, hint: c.home.homesHint },
    { label: c.home.stale, value: listings.filter((item) => isStale(item.lastChecked)).length, hint: c.home.staleHint },
    { label: c.home.contracts, value: dueContracts.length, hint: c.home.contractsHint },
    { label: c.home.manual, value: manual.length, hint: c.home.manualHint },
  ];

  return (
    <div>
      <PageHead title={c.home.greet} lede={`${formatWeekday(DEMO_DAY, lang)}, ${formatDay(DEMO_DAY, lang)}. ${c.home.lede}`} />
      <section className="desk-stats" aria-label={c.home.greet}>
        {kpis.map((item) => (
          <div key={item.label} className="desk-stat">
            <span>{item.label}</span>
            <b>{item.value}</b>
            <em>{item.hint}</em>
          </div>
        ))}
      </section>
      <div className="desk-home-grid">
        <section>
          <h2 className="desk-section-title">{c.home.contacts}</h2>
          <div className="desk-table-wrap">
            <table className="desk-table">
              <thead>
                <tr>
                  <th>{c.calendar.time}</th>
                  <th>{c.customer}</th>
                  <th>{c.note}</th>
                  <th>{c.status}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td data-role="hide">{row.time}</td>
                    <td data-role="name">
                      <Link className="desk-row-link" href={row.href}>{row.name}</Link>
                      <span className="desk-meta desk-m-only">{row.time} · {row.detail}</span>
                    </td>
                    <td data-role="hide" className="desk-wrap">{row.detail}</td>
                    <td data-role="badge"><span className="desk-status"><i className="desk-dot is-green" aria-hidden="true" />{row.kind}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length === 0 ? <p className="desk-empty">{c.empty}</p> : null}
          </div>
        </section>
        <section>
          <h2 className="desk-section-title">{c.home.hand}</h2>
          <div className="desk-table-wrap">
            <table className="desk-table" style={{ minWidth: 0 }}>
              <tbody>
                {manual.map((lead) => (
                  <tr key={lead.id}>
                    <td data-role="name"><Link className="desk-row-link" href="/demo/agent-desk/crm">{personName(lead, lang)}</Link></td>
                    <td data-role="badge"><span className="desk-status"><i className="desk-dot is-amber" aria-hidden="true" />{c.sendManually}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {manual.length === 0 ? <p className="desk-empty">{c.empty}</p> : null}
          </div>
        </section>
      </div>
    </div>
  );
}
