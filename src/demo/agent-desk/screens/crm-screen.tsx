'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { clsx } from 'clsx';
import {
  STAGES,
  areaLabel,
  bahtCompact,
  formatDay,
  personName,
  priceLabel,
  windowHoursLeft,
  windowOpen,
  type Lead,
  type Stage,
} from '../model';
import { isDue, manualMessage, openLead } from '../logic';
import { useScope } from '../scope';
import { TEAM } from '../seed';
import { patchLead, setMatchLead } from '../store';
import { CopyButton, FilterNote, PageHead, useCopy, useLang } from '../ui';

export function CrmScreen() {
  const { leads } = useScope();
  const lang = useLang();
  const c = useCopy();
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);
  const [view, setView] = useState<'list' | 'board'>('list');
  const lead = leads.find((item) => item.id === openId) ?? null;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div>
      <PageHead kicker={c.crm.kicker} title={c.crm.title} lede={c.crm.lede} />
      <FilterNote />
      <div className="desk-filters">
        <button type="button" className={clsx('desk-btn desk-btn-tiny', view === 'list' && 'desk-btn-solid')} onClick={() => setView('list')}>{c.listView}</button>
        <button type="button" className={clsx('desk-btn desk-btn-tiny', view === 'board' && 'desk-btn-solid')} onClick={() => setView('board')}>{c.boardView}</button>
      </div>
      {view === 'list' ? (
        <div className="desk-table-wrap">
          <table className="desk-table">
            <thead>
              <tr>
                <th>{c.customer}</th>
                <th>{c.area}</th>
                <th>{c.intent}</th>
                <th>{c.budget}</th>
                <th>{c.crm.stage}</th>
                <th>{c.status}</th>
                <th>{c.crm.follow}</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((item) => {
                const closed = openLead(item) && !windowOpen(item.lastInbound);
                const hours = windowHoursLeft(item.lastInbound);
                return (
                  <tr key={item.id}>
                    <td data-role="name">
                      <button type="button" className="desk-btn desk-btn-tiny" onClick={() => setOpenId(item.id)}>{personName(item, lang)}</button>
                      <span className="desk-meta desk-m-only">{areaLabel(item.area, lang)} · {item.intent === 'rent' ? priceLabel(item.budget, 'rent', lang) : bahtCompact(item.budget)}</span>
                    </td>
                    <td data-role="hide">{areaLabel(item.area, lang)}</td>
                    <td data-role="hide">{item.intent === 'rent' ? c.rent : c.buy}</td>
                    <td data-role="hide">{item.intent === 'rent' ? priceLabel(item.budget, 'rent', lang) : bahtCompact(item.budget)}</td>
                    <td data-role="hide">
                      <select aria-label={c.crm.stage} className="desk-select" value={item.stage} onChange={(event) => patchLead(item.id, { stage: event.target.value as Stage })}>
                        {STAGES.map((stage) => <option key={stage} value={stage}>{c.stages[stage]}</option>)}
                      </select>
                    </td>
                    <td data-role="badge">
                      {closed ? <span className="desk-status"><i className="desk-dot is-amber" />{c.sendManually}</span> : openLead(item) ? <span className="desk-status"><i className="desk-dot is-green" />{hours < 1 ? c.underHour : `${hours} ${c.hoursLeft}`}</span> : c.stages[item.stage]}
                    </td>
                    <td data-role="hide">{item.followUp ? formatDay(item.followUp, lang) : '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
      {view === 'board' ? <div className="desk-board">
        {STAGES.map((stage) => {
          const column = leads.filter((item) => item.stage === stage);
          return (
            <section key={stage} className="desk-col" aria-label={c.stages[stage]}>
              <header className="desk-col-head">
                <span>{c.stages[stage]}</span>
                <span>{column.length}</span>
              </header>
              {column.map((item) => (
                <LeadCard key={item.id} lead={item} onOpen={() => setOpenId(item.id)} />
              ))}
            </section>
          );
        })}
      </div> : null}
      {lead ? (
        <>
          <button type="button" className="desk-backdrop" aria-label={c.close} onClick={() => setOpenId(null)} />
          <aside className="desk-panel" role="dialog" aria-modal="true" aria-labelledby="lead-title">
            <button type="button" className="desk-btn desk-btn-quiet desk-btn-tiny" onClick={() => setOpenId(null)}>{c.close}</button>
            <h2 id="lead-title" style={{ marginTop: 16 }}>{personName(lead, lang)}</h2>
            <p className="desk-meta">{lead.phone}</p>
            <p style={{ marginTop: 12 }}>{lang === 'my' ? lead.noteMy : lead.noteEn}</p>
            <p className="desk-meta" style={{ marginTop: 8 }}>
              {areaLabel(lead.area, lang)} · {lead.intent === 'rent' ? c.rent : c.buy} · {priceLabel(lead.budget, lead.intent, lang)}
            </p>
            <p className="desk-meta">{c.moveIn}: {formatDay(lead.moveIn, lang)}</p>
            <p className="desk-meta">{c.agent}: {personName(TEAM.find((item) => item.id === lead.agentId) ?? TEAM[0], lang)}</p>
            <label className="desk-stack" style={{ marginTop: 16 }}>
              {c.crm.stage}
              <select className="desk-field" value={lead.stage} onChange={(event) => patchLead(lead.id, { stage: event.target.value as Stage })}>
                {STAGES.map((stage) => (
                  <option key={stage} value={stage}>{c.stages[stage]}</option>
                ))}
              </select>
            </label>
            <label className="desk-stack">
              {c.crm.follow}
              <input
                className="desk-field"
                type="date"
                value={lead.followUp ?? ''}
                onChange={(event) => patchLead(lead.id, { followUp: event.target.value || null })}
              />
            </label>
            {lead.followUp ? (
              <button type="button" className="desk-btn desk-btn-quiet" onClick={() => patchLead(lead.id, { followUp: null })}>
                {c.crm.clearFollow}
              </button>
            ) : null}
            {openLead(lead) && isDue(lead.followUp) ? <p className="desk-pill is-alert">{c.crm.reminder}</p> : null}
            {openLead(lead) && !windowOpen(lead.lastInbound) ? (
              <section className="desk-manual" style={{ marginTop: 16 }}>
                <header><strong>{c.sendManually}</strong></header>
                <p className="desk-muted">{c.windowClosed}</p>
                <p>{manualMessage(lead)}</p>
                <CopyButton text={manualMessage(lead)} label={c.copy} copied={c.copied} />
              </section>
            ) : null}
            <button
              type="button"
              className="desk-btn"
              style={{ marginTop: 16 }}
              onClick={() => {
                setMatchLead(lead.id);
                router.push('/demo/agent-desk/match');
              }}
            >
              {c.match.see}
            </button>
          </aside>
        </>
      ) : null}
    </div>
  );
}

function LeadCard({ lead, onOpen }: { lead: Lead; onOpen: () => void }) {
  const lang = useLang();
  const c = useCopy();
  const closed = openLead(lead) && !windowOpen(lead.lastInbound);
  const hours = windowHoursLeft(lead.lastInbound);
  const price = lead.intent === 'rent' ? priceLabel(lead.budget, 'rent', lang) : bahtCompact(lead.budget);
  return (
    <article className="desk-lead">
      <button type="button" className="desk-lead-open" onClick={onOpen}>
        <strong>{personName(lead, lang)}</strong>
        <span className="desk-meta">{areaLabel(lead.area, lang)} · {lead.intent === 'rent' ? c.rent : c.buy}</span>
        <span>{price}</span>
        {closed ? <span className="desk-pill is-manual">{c.sendManually}</span> : null}
        {!closed && openLead(lead) ? (
          <span className="desk-pill is-open">{hours < 1 ? c.underHour : `${hours} ${c.hoursLeft}`}</span>
        ) : null}
        {openLead(lead) && isDue(lead.followUp) ? <span className="desk-pill is-alert">{c.crm.reminder}</span> : null}
      </button>
      <select aria-label={c.crm.stage} value={lead.stage} onChange={(event) => patchLead(lead.id, { stage: event.target.value as Stage })}>
        {STAGES.map((stage) => (
          <option key={stage} value={stage}>{c.stages[stage]}</option>
        ))}
      </select>
    </article>
  );
}
