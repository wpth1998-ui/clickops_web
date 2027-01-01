'use client';

import { useState } from 'react';
import { BUYER_DOCS, RENTER_DOCS, personName, type DocKey, type Intent } from '../model';
import { useScope } from '../scope';
import { toggleDoc } from '../store';
import { FilterNote, PageHead, useCopy, useLang } from '../ui';

export function DocumentsScreen() {
  const { leads, state } = useScope();
  const lang = useLang();
  const c = useCopy();
  const [kind, setKind] = useState<Intent>('rent');
  const pool = leads.filter((lead) => lead.intent === kind);
  const [leadId, setLeadId] = useState(pool[0]?.id ?? '');
  const lead = pool.find((item) => item.id === leadId) ?? pool[0];
  const keys = kind === 'rent' ? RENTER_DOCS : BUYER_DOCS;
  const checks = lead ? state.docs[lead.id] ?? {} : {};
  const done = keys.filter((key) => checks[key]).length;

  return (
    <div>
      <PageHead kicker={c.documents.kicker} title={c.documents.title} lede={c.documents.lede} pro />
      <FilterNote />
      <div className="desk-pills">
        <button type="button" className={kind === 'rent' ? 'desk-btn desk-btn-tiny' : 'desk-btn desk-btn-tiny desk-btn-quiet'} onClick={() => { setKind('rent'); setLeadId(''); }}>
          {c.documents.renter}
        </button>
        <button type="button" className={kind === 'buy' ? 'desk-btn desk-btn-tiny' : 'desk-btn desk-btn-tiny desk-btn-quiet'} onClick={() => { setKind('buy'); setLeadId(''); }}>
          {c.documents.buyer}
        </button>
      </div>
      <div className="desk-docs">
        <section className="desk-card desk-card-pad desk-stack">
          <label className="desk-stack">
            {c.documents.pick}
            <select className="desk-field" value={lead?.id ?? ''} onChange={(event) => setLeadId(event.target.value)}>
              {pool.map((item) => (
                <option key={item.id} value={item.id}>{personName(item, lang)}</option>
              ))}
            </select>
          </label>
          {lead ? keys.map((key) => (
            <label key={key} className="desk-check">
              <input type="checkbox" checked={!!checks[key as DocKey]} onChange={() => toggleDoc(lead.id, key)} />
              <span>{c.docs[key]}</span>
            </label>
          )) : <p className="desk-empty">{c.empty}</p>}
        </section>
        <aside className="desk-card desk-card-pad desk-stack">
          <p className="desk-kicker">{c.documents.progress}</p>
          <p className="desk-num desk-kpi-value">{done} {c.documents.of} {keys.length}</p>
          <div className="desk-meter" role="meter" aria-valuenow={done} aria-valuemin={0} aria-valuemax={keys.length} aria-label={c.documents.progress}>
            <span style={{ width: `${keys.length ? (done / keys.length) * 100 : 0}%` }} />
          </div>
          <p className="desk-muted">{kind === 'rent' ? c.documents.renter : c.documents.buyer}</p>
        </aside>
      </div>
    </div>
  );
}
