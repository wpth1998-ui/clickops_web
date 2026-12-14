'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import {
  areaLabel,
  clock,
  formatDay,
  personName,
  priceLabel,
  windowHoursLeft,
  windowOpen,
  type Lead,
  type Thread,
} from '../model';
import { manualMessage } from '../logic';
import { useScope } from '../scope';
import { CopyButton, PageHead, useCopy, useLang } from '../ui';

export function InboxScreen({ channel }: { channel: 'messenger' | 'line' }) {
  const { threads, state } = useScope();
  const list = threads.filter((thread) => thread.channel === channel);
  const [active, setActive] = useState(list[0]?.id ?? '');
  const thread = list.find((item) => item.id === active) ?? list[0];
  const lang = useLang();
  const c = useCopy();
  const lead = thread?.leadId ? state.leads.find((item) => item.id === thread.leadId) : undefined;
  const pro = channel === 'line';

  return (
    <div>
      <PageHead
        kicker={channel === 'line' ? c.inbox.lineKicker : c.inbox.kicker}
        title={channel === 'line' ? c.inbox.lineTitle : c.inbox.title}
        lede={channel === 'line' ? c.inbox.lineLede : c.inbox.lede}
        pro={pro}
      />
      {list.length === 0 || !thread ? <p className="desk-empty">{c.empty}</p> : null}
      {thread ? (
        <div className="desk-inbox">
          <div className="desk-thread-list">
            {list.map((item) => (
              <button
                key={item.id}
                type="button"
                className={clsx('desk-thread', item.id === thread.id && 'is-on')}
                onClick={() => setActive(item.id)}
              >
                <strong>{personName(item, lang)}</strong>
                <span className="desk-meta">{clock(item.lines[item.lines.length - 1]?.at ?? '')}</span>
              </button>
            ))}
          </div>
          <div className="desk-thread-view">
            {thread.lines.map((line) => {
              const other = lang === 'en' ? line.en : line.my;
              const showOther = (lang === 'en' ? line.originalLang !== 'en' : line.originalLang !== 'my') && other !== line.original;
              return (
                <article key={line.id} className={clsx('desk-msg', line.from === 'desk' && 'is-desk')}>
                  <header>
                    <span>
                      {line.from === 'customer' ? c.customer : line.auto ? c.ai : channel === 'line' ? c.oa : c.agent}
                    </span>
                    <span>{clock(line.at)}</span>
                  </header>
                  <p>{line.original}</p>
                  {showOther ? (
                    <p className="desk-translate">
                      {c.translation}: {other}
                    </p>
                  ) : null}
                </article>
              );
            })}
            {lead && !windowOpen(lead.lastInbound) ? <Manual lead={lead} /> : null}
          </div>
          <Qual thread={thread} lead={lead} />
        </div>
      ) : null}
    </div>
  );
}

function Qual({ thread, lead }: { thread: Thread; lead: Lead | undefined }) {
  const lang = useLang();
  const c = useCopy();
  const note = lead
    ? { intent: lead.intent, budget: lead.budget, area: lead.area, people: lead.people, moveIn: lead.moveIn }
    : thread.note;
  if (!note) return <aside className="desk-qual"><p className="desk-muted">{c.inbox.qualify}</p></aside>;
  const open = lead ? windowOpen(lead.lastInbound) : null;
  const hours = lead ? windowHoursLeft(lead.lastInbound) : 0;
  return (
    <aside className="desk-qual">
      <header>
        <strong>{c.inbox.qualify}</strong>
      </header>
      <dl className="desk-kv">
        <dt>{c.budget}</dt>
        <dd>{priceLabel(note.budget, note.intent, lang)}</dd>
        <dt>{c.area}</dt>
        <dd>{areaLabel(note.area, lang)}</dd>
        <dt>{c.moveIn}</dt>
        <dd>{note.moveIn ? formatDay(note.moveIn, lang) : '—'}</dd>
        <dt>{c.people}</dt>
        <dd>{note.people}</dd>
        <dt>{c.intent}</dt>
        <dd>{note.intent === 'rent' ? c.rent : c.buy}</dd>
      </dl>
      {lead ? (
        <p className="desk-meta" style={{ marginTop: 12 }}>
          {open ? (
            hours < 1 ? c.underHour : `${c.windowOpen} · ${hours} ${c.hoursLeft}`
          ) : (
            c.sendManually
          )}
        </p>
      ) : null}
    </aside>
  );
}

function Manual({ lead }: { lead: Lead }) {
  const c = useCopy();
  const text = manualMessage(lead);
  return (
    <section className="desk-manual">
      <header>
        <strong>{c.sendManually}</strong>
      </header>
      <p className="desk-muted">{c.windowClosed}</p>
      <p>{text}</p>
      <CopyButton text={text} label={c.copy} copied={c.copied} />
    </section>
  );
}
