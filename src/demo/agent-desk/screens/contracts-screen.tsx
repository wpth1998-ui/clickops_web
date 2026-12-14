'use client';

import { daysUntil, formatDay, personName } from '../model';
import { contractUrgency } from '../logic';
import { useScope } from '../scope';
import { TEAM } from '../seed';
import { FilterNote, PageHead, useCopy, useLang } from '../ui';

export function ContractsScreen() {
  const { contracts, state } = useScope();
  const lang = useLang();
  const c = useCopy();
  const rows = [...contracts].sort((a, b) => a.ends.localeCompare(b.ends));

  return (
    <div>
      <PageHead kicker={c.contracts.kicker} title={c.contracts.title} lede={c.contracts.lede} pro />
      <FilterNote />
      <div className="desk-card desk-table-wrap">
        <table className="desk-table">
          <thead>
            <tr>
              <th>{c.contracts.party}</th>
              <th>{c.calendar.home}</th>
              <th>{c.contracts.kind}</th>
              <th>{c.contracts.ends}</th>
              <th>{c.contracts.left}</th>
              <th>{c.agent}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => {
              const home = state.listings.find((listing) => listing.id === item.listingId);
              const agent = TEAM.find((member) => member.id === item.agentId);
              const days = daysUntil(item.ends);
              const tone = contractUrgency(item.ends);
              return (
                <tr key={item.id}>
                  <td data-role="name">
                    {lang === 'my' ? item.partyMy : item.partyEn}
                    <span className="desk-meta desk-m-only">{home ? home.nameEn : ''} · {formatDay(item.ends, lang)}</span>
                  </td>
                  <td data-role="hide">{home ? home.nameEn : ''}</td>
                  <td data-role="hide">{item.kind === 'rent' ? c.rent : c.buy}</td>
                  <td data-role="hide">{formatDay(item.ends, lang)}</td>
                  <td data-role="badge">
                    <div className="desk-inline">
                      <span>{days < 0 ? c.contracts.passed : days}</span>
                      {tone === 'alert' ? <span className="desk-badge"><i className="desk-dot is-red" aria-hidden="true" />{c.contracts.alert}</span> : null}
                    </div>
                  </td>
                  <td data-role="hide">{agent ? personName(agent, lang) : ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 ? <p className="desk-empty" style={{ padding: 16 }}>{c.empty}</p> : null}
      </div>
    </div>
  );
}
