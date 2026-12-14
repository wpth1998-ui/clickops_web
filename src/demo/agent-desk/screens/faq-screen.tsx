'use client';

import { useState } from 'react';
import type { Faq, FaqTopic } from '../model';
import { newFaq, saveFaq, useDeskState } from '../store';
import { PageHead, useCopy, useLang } from '../ui';

const TOPICS: FaqTopic[] = ['deposit', 'tm30', 'contract', 'other'];

export function FaqScreen() {
  const { faqs } = useDeskState();
  const lang = useLang();
  const c = useCopy();
  const [topic, setTopic] = useState<FaqTopic | 'all'>('all');
  const [draft, setDraft] = useState<Faq | null>(null);
  const [error, setError] = useState('');
  const shown = faqs.filter((item) => topic === 'all' || item.topic === topic);

  const save = () => {
    if (!draft) return;
    if (!draft.qEn.trim() || !draft.qMy.trim() || !draft.aEn.trim() || !draft.aMy.trim()) {
      setError(c.faq.required);
      return;
    }
    saveFaq(draft);
    setDraft(null);
    setError('');
  };

  return (
    <div>
      <PageHead kicker={c.faq.kicker} title={c.faq.title} lede={c.faq.lede} />
      <div className="desk-filters">
        <button type="button" className={topic === 'all' ? 'desk-btn desk-btn-tiny' : 'desk-btn desk-btn-tiny desk-btn-quiet'} onClick={() => setTopic('all')}>
          {c.all}
        </button>
        {TOPICS.map((item) => (
          <button
            key={item}
            type="button"
            className={topic === item ? 'desk-btn desk-btn-tiny' : 'desk-btn desk-btn-tiny desk-btn-quiet'}
            onClick={() => setTopic(item)}
          >
            {c.topics[item]}
          </button>
        ))}
        <button
          type="button"
          className="desk-btn desk-btn-tiny"
          onClick={() => {
            setDraft(newFaq(topic === 'all' ? 'other' : topic));
            setError('');
          }}
        >
          {c.faq.add}
        </button>
      </div>
      {draft ? (
        <form
          className="desk-card desk-card-pad desk-stack"
          onSubmit={(event) => {
            event.preventDefault();
            save();
          }}
        >
          <label className="desk-stack">
            {c.faq.topic}
            <select className="desk-field" value={draft.topic} onChange={(event) => setDraft({ ...draft, topic: event.target.value as FaqTopic })}>
              {TOPICS.map((item) => (
                <option key={item} value={item}>
                  {c.topics[item]}
                </option>
              ))}
            </select>
          </label>
          <label className="desk-stack">
            {c.faq.qEn}
            <input className="desk-field" value={draft.qEn} onChange={(event) => setDraft({ ...draft, qEn: event.target.value })} />
          </label>
          <label className="desk-stack">
            {c.faq.qMy}
            <input className="desk-field" value={draft.qMy} onChange={(event) => setDraft({ ...draft, qMy: event.target.value })} />
          </label>
          <label className="desk-stack">
            {c.faq.aEn}
            <textarea className="desk-textarea" value={draft.aEn} onChange={(event) => setDraft({ ...draft, aEn: event.target.value })} />
          </label>
          <label className="desk-stack">
            {c.faq.aMy}
            <textarea className="desk-textarea" value={draft.aMy} onChange={(event) => setDraft({ ...draft, aMy: event.target.value })} />
          </label>
          {error ? <p className="desk-muted">{error}</p> : null}
          <div className="desk-actions">
            <button type="submit" className="desk-btn">{c.save}</button>
            <button type="button" className="desk-btn desk-btn-quiet" onClick={() => setDraft(null)}>{c.cancel}</button>
          </div>
        </form>
      ) : null}
      <div className="desk-stack" style={{ marginTop: 16 }}>
        {shown.map((item) => (
          <article key={item.id} className="desk-card desk-card-pad desk-stack">
            <p className="desk-kicker">{c.topics[item.topic]}</p>
            <h2>{lang === 'my' ? item.qMy : item.qEn}</h2>
            <p className="desk-lede">{lang === 'my' ? item.aMy : item.aEn}</p>
            <button type="button" className="desk-btn desk-btn-tiny desk-btn-quiet" onClick={() => { setDraft(item); setError(''); }}>
              {c.edit}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
