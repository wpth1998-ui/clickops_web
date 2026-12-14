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
                  <td>
                    <strong>{lang === 'my' ? item.titleMy : item.titleEn}</strong>
                    <span className="desk-meta">{home ? (lang === 'my' ? home.nameMy : home.nameEn) : ''}</span>
                  </td>
                  <td>{member(item.agentId)}</td>
                  <td>{member(item.coAgentId)}</td>
                  <td>{item.splitAgent} / {100 - item.splitAgent}</td>
                  <td>{baht(item.fee)}</td>
                  <td>
                    <span className={item.status === 'paid' ? 'desk-pill is-paid' : 'desk-pill is-pending'}>
                      {item.status === 'paid' ? c.paid : c.pending}
                    </span>
                    {item.status === 'pending' ? (
                      <button type="button" className="desk-btn desk-btn-tiny desk-btn-quiet" style={{ marginTop: 8 }} onClick={() => markCommission(item.id, 'paid')}>
                        {c.markPaid}
                      </button>
                    ) : null}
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
