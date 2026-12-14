'use client';

import { useState } from 'react';
import { formatDay, personName } from '../model';
import { ownerMessage } from '../logic';
import { useScope } from '../scope';
import { TEAM } from '../seed';
import { addOwnerCheck } from '../store';
import { CopyButton, FilterNote, PageHead, useCopy, useLang } from '../ui';

export function OwnersScreen() {
  const { state, ownerChecks } = useScope();
  const available = state.listings.filter((item) => item.status === 'available');
  const lang = useLang();
  const c = useCopy();
  const [listingId, setListingId] = useState(available.find((item) => item.id === 'asok')?.id ?? available[0]?.id ?? '');
  const [date, setDate] = useState('2026-12-15');
  const [time, setTime] = useState('11:00');
  const [answer, setAnswer] = useState<'pending' | 'available' | 'unavailable'>('pending');
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);
  const listing = state.listings.find((item) => item.id === listingId) ?? available[0];
  const message = listing ? ownerMessage(listing, date, time) : '';

  return (
    <div>
      <PageHead kicker={c.owners.kicker} title={c.owners.title} lede={c.owners.lede} pro />
      <FilterNote />
      <div className="desk-owner">
        <form
          className="desk-card desk-card-pad desk-stack"
          onSubmit={(event) => {
            event.preventDefault();
            if (!listing) return;
            addOwnerCheck({
              listingId: listing.id,
              agentId: listing.agentId,
              slotDate: date,
              slotTime: time,
              answer,
              note,
            });
            setSaved(true);
            setNote('');
          }}
        >
          <label className="desk-stack">
            {c.owners.listing}
            <select className="desk-field" value={listing?.id ?? ''} onChange={(event) => setListingId(event.target.value)}>
              {available.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nameEn} · {item.unit}
                </option>
              ))}
            </select>
          </label>
          <label className="desk-stack">
            {c.owners.date}
            <input className="desk-field" type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
          </label>
          <label className="desk-stack">
            {c.owners.time}
            <input className="desk-field" type="time" value={time} onChange={(event) => setTime(event.target.value)} required />
          </label>
          <section className="desk-manual">
            <header><strong>{c.owners.message}</strong></header>
            <p>{message}</p>
            <CopyButton text={message} label={c.copy} copied={c.copied} />
          </section>
          <fieldset className="desk-stack" style={{ border: 0, padding: 0 }}>
            <legend>{c.owners.answer}</legend>
            {([
              ['pending', c.waiting],
              ['available', c.ownerYes],
              ['unavailable', c.ownerNo],
            ] as const).map(([value, label]) => (
              <label key={value} className="desk-checkline">
                <input type="radio" name="owner-answer" value={value} checked={answer === value} onChange={() => setAnswer(value)} />
                {label}
              </label>
            ))}
          </fieldset>
          <label className="desk-stack">
            {c.note}
            <textarea className="desk-textarea" value={note} onChange={(event) => setNote(event.target.value)} />
          </label>
          <button type="submit" className="desk-btn">{c.record}</button>
          {saved ? <p className="desk-muted">{c.owners.saved}</p> : null}
        </form>
        <section className="desk-card desk-card-pad">
          <h2 className="desk-section-title">{c.owners.history}</h2>
          {ownerChecks.length === 0 ? <p className="desk-empty">{c.owners.none}</p> : null}
          {ownerChecks.map((item) => {
            const home = state.listings.find((row) => row.id === item.listingId);
            const agent = TEAM.find((row) => row.id === item.agentId);
            const label = item.answer === 'available' ? c.ownerYes : item.answer === 'unavailable' ? c.ownerNo : c.waiting;
            const tone = item.answer === 'available' ? 'is-green' : item.answer === 'unavailable' ? 'is-red' : 'is-amber';
            return (
              <article key={item.id} className="desk-answer">
                <div>
                  <strong>{home ? home.nameEn : item.listingId}</strong>
                  <span className="desk-meta">{formatDay(item.slotDate, lang)} · {item.slotTime}</span>
                  {item.note ? <span className="desk-note">{item.note}</span> : null}
                  <span className="desk-meta">{agent ? personName(agent, lang) : ''}</span>
                </div>
                <span className="desk-badge">
                  <i className={`desk-dot ${tone}`} aria-hidden="true" />
                  {label}
                </span>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
