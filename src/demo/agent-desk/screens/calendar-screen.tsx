'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import {
  DEMO_DAY,
  WEEKDAYS,
  clock,
  dayKey,
  formatDay,
  monthGrid,
  personName,
} from '../model';
import { useScope } from '../scope';
import { addAppointment } from '../store';
import { FilterNote, PageHead, useCopy, useLang } from '../ui';

export function CalendarScreen() {
  const { appointments, leads, state } = useScope();
  const lang = useLang();
  const c = useCopy();
  const [cursor, setCursor] = useState({ year: 2026, month: 12 });
  const [day, setDay] = useState(DEMO_DAY);
  const [leadId, setLeadId] = useState(leads[0]?.id ?? '');
  const [listingId, setListingId] = useState(state.listings[0]?.id ?? '');
  const [time, setTime] = useState('11:00');
  const [saved, setSaved] = useState(false);
  const cells = monthGrid(cursor.year, cursor.month);
  const title = formatDay(`${cursor.year}-${String(cursor.month).padStart(2, '0')}-01`, lang).replace(/^\d+\s/, '');
  const onDay = appointments
    .filter((item) => dayKey(item.at) === day)
    .sort((a, b) => a.at.localeCompare(b.at));

  const shift = (delta: number) => {
    const date = new Date(Date.UTC(cursor.year, cursor.month - 1 + delta, 1));
    setCursor({ year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 });
  };

  return (
    <div>
      <PageHead kicker={c.calendar.kicker} title={c.calendar.title} lede={c.calendar.lede} />
      <FilterNote />
      <div className="desk-cal">
        <section className="desk-card desk-card-pad">
          <div className="desk-cal-head">
            <button type="button" className="desk-btn desk-btn-quiet desk-btn-tiny" onClick={() => shift(-1)} aria-label={c.calendar.prev}>
              {c.calendar.prev}
            </button>
            <h2>{title}</h2>
            <button type="button" className="desk-btn desk-btn-quiet desk-btn-tiny" onClick={() => shift(1)} aria-label={c.calendar.next}>
              {c.calendar.next}
            </button>
          </div>
          <div className="desk-cal-dow">
            {(lang === 'my' ? WEEKDAYS.my : WEEKDAYS.shortEn).map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
          <div className="desk-cal-grid">
            {cells.map((cell, index) => {
              if (!cell) return <span key={`e-${index}`} className="desk-day is-empty" />;
              const count = appointments.filter((item) => dayKey(item.at) === cell).length;
              return (
                <button
                  key={cell}
                  type="button"
                  className={clsx('desk-day', cell === day && 'is-on', cell === DEMO_DAY && 'is-today')}
                  onClick={() => setDay(cell)}
                >
                  <span>{Number(cell.slice(8))}</span>
                  <span>{Array.from({ length: Math.min(count, 3) }, (_, dot) => <i key={dot} className="desk-cal-mark" />)}</span>
                </button>
              );
            })}
          </div>
        </section>
        <aside className="desk-stack">
          <section className="desk-card desk-card-pad">
            <h2 className="desk-section-title">{c.calendar.agenda}</h2>
            <p className="desk-muted">{formatDay(day, lang)}</p>
            {onDay.length === 0 ? <p className="desk-empty">{c.calendar.none}</p> : (
              <div className="desk-table-wrap">
                <table className="desk-table" style={{ minWidth: 0 }}>
                  <thead>
                    <tr>
                      <th>{c.calendar.time}</th>
                      <th>{c.calendar.lead}</th>
                      <th>{c.calendar.home}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {onDay.map((item) => {
                      const lead = state.leads.find((row) => row.id === item.leadId);
                      const listing = state.listings.find((row) => row.id === item.listingId);
                      const who = lead ? personName(lead, lang) : '';
                      const where = listing ? listing.nameEn : '';
                      return (
                        <tr key={item.id}>
                          <td data-role="hide">{clock(item.at)}</td>
                          <td data-role="name">
                            {who}
                            <span className="desk-meta desk-m-only">{clock(item.at)} · {where}</span>
                          </td>
                          <td data-role="badge">{where}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
          <form
            className="desk-card desk-card-pad desk-stack"
            onSubmit={(event) => {
              event.preventDefault();
              const lead = state.leads.find((row) => row.id === leadId);
              if (!lead || !listingId || !day || !time) return;
              addAppointment({
                id: `apt-${crypto.randomUUID()}`,
                leadId,
                listingId,
                agentId: lead.agentId,
                at: `${day}T${time}:00+07:00`,
              });
              setSaved(true);
            }}
          >
            <h2 className="desk-section-title">{c.calendar.book}</h2>
            <label className="desk-stack">
              {c.calendar.lead}
              <select className="desk-field" value={leadId} onChange={(event) => setLeadId(event.target.value)}>
                {state.leads.map((lead) => (
                  <option key={lead.id} value={lead.id}>{personName(lead, lang)}</option>
                ))}
              </select>
            </label>
            <label className="desk-stack">
              {c.calendar.home}
              <select className="desk-field" value={listingId} onChange={(event) => setListingId(event.target.value)}>
                {state.listings.map((listing) => (
                  <option key={listing.id} value={listing.id}>
                    {listing.nameEn}
                  </option>
                ))}
              </select>
            </label>
            <label className="desk-stack">
              {c.calendar.date}
              <input className="desk-field" type="date" value={day} onChange={(event) => setDay(event.target.value)} required />
            </label>
            <label className="desk-stack">
              {c.calendar.time}
              <input className="desk-field" type="time" value={time} onChange={(event) => setTime(event.target.value)} required />
            </label>
            <button type="submit" className="desk-btn" disabled={!leadId || !listingId}>{c.calendar.book}</button>
            {saved ? <p className="desk-muted">{c.calendar.booked}</p> : null}
          </form>
        </aside>
      </div>
    </div>
  );
}
