'use client';

import { baht, personName } from '../model';
import { useScope } from '../scope';
import { TEAM } from '../seed';
import { markCommission } from '../store';
import { FilterNote, PageHead, useCopy, useLang } from '../ui';

export function CommissionsScreen() {
  const { commissions, state } = useScope();
  const lang = useLang();
  const c = useCopy();
  const member = (id: string) => {
    const found = TEAM.find((item) => item.id === id);
    return found ? personName(found, lang) : id;
  };

  return (
    <div>
      <PageHead kicker={c.commission.kicker} title={c.commission.title} lede={c.commission.lede} pro />
      <FilterNote />
      <div className="desk-card desk-table-wrap">
        <table className="desk-table">
          <thead>
            <tr>
              <th>{c.commission.deal}</th>
              <th>{c.commission.you}</th>
              <th>{c.commission.co}</th>
              <th>{c.commission.split}</th>
              <th>{c.commission.fee}</th>
              <th>{c.status}</th>
            </tr>
          </thead>
          <tbody>
            {commissions.map((item) => {
              const home = state.listings.find((listing) => listing.id === item.listingId);
              return (
                <tr key={item.id}>
                  <td data-role="name">
                    <strong>{lang === 'my' ? item.titleMy : item.titleEn}</strong>
                    <span className="desk-meta">{home ? home.nameEn : ''}</span>
                    <span className="desk-meta desk-m-only">{baht(item.fee)} · {item.splitAgent}/{100 - item.splitAgent}</span>
                  </td>
                  <td data-role="hide">{member(item.agentId)}</td>
                  <td data-role="hide">{member(item.coAgentId)}</td>
                  <td data-role="hide">{item.splitAgent} / {100 - item.splitAgent}</td>
                  <td data-role="hide">{baht(item.fee)}</td>
                  <td data-role="badge">
                    <div className="desk-inline">
                      <span className="desk-status">
                        <i className={`desk-dot ${item.status === 'paid' ? 'is-green' : 'is-amber'}`} aria-hidden="true" />
                        {item.status === 'paid' ? c.paid : c.pending}
                      </span>
                      {item.status === 'pending' ? (
                        <button type="button" className="desk-btn desk-btn-tiny" onClick={() => markCommission(item.id, 'paid')}>{c.markPaid}</button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {commissions.length === 0 ? <p className="desk-empty" style={{ padding: 16 }}>{c.empty}</p> : null}
      </div>
    </div>
  );
}
