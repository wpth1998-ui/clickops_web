'use client';

import { clsx } from 'clsx';
import {
  areaLabel,
  bahtCompact,
  bedroomLabel,
  formatDay,
  personName,
  priceLabel,
} from '../model';
import { matchListings, reasonText } from '../logic';
import { useScope } from '../scope';
import { setMatchLead } from '../store';
import { FilterNote, ListingPhoto, PageHead, useCopy, useLang } from '../ui';

const RANKS = ['best', 'close', 'also'] as const;

export function MatchScreen() {
  const { leads, state } = useScope();
  const lang = useLang();
  const c = useCopy();
  const pool = leads.filter((lead) => lead.stage !== 'lost');
  const selected = pool.find((lead) => lead.id === state.matchLeadId) ?? pool[0];
  const matches = selected ? matchListings(selected, state.listings) : [];

  return (
    <div>
      <PageHead kicker={c.match.kicker} title={c.match.title} lede={c.match.lede} />
      <FilterNote />
      <div className="desk-pills" role="listbox" aria-label={c.crm.title}>
        {pool.map((lead) => (
          <button
            key={lead.id}
            type="button"
            className={clsx('desk-btn desk-btn-tiny', lead.id === selected?.id && 'desk-btn-solid')}
            onClick={() => setMatchLead(lead.id)}
            aria-pressed={lead.id === selected?.id}
          >
            {personName(lead, lang)}
          </button>
        ))}
      </div>
      {selected ? (
        <div className="desk-match">
          <aside className="desk-card desk-card-pad desk-stack">
            <p className="desk-kicker">{c.extracted}</p>
            <h2>{personName(selected, lang)}</h2>
            <p>{selected.intent === 'rent' ? c.rent : c.buy}</p>
            <p className="desk-meta">{c.budget}: {priceLabel(selected.budget, selected.intent, lang)}</p>
            <p className="desk-meta">{c.area}: {areaLabel(selected.area, lang)}</p>
            <p className="desk-meta">{c.moveIn}: {formatDay(selected.moveIn, lang)}</p>
            <p className="desk-meta">{c.people}: {selected.people}</p>
            <p>{lang === 'my' ? selected.noteMy : selected.noteEn}</p>
          </aside>
          <div className="desk-table-wrap">
            <table className="desk-table">
              <thead>
                <tr>
                  <th>{c.calendar.home}</th>
                  <th>{c.match.best}</th>
                  <th>{c.rent}</th>
                  <th>{c.station}</th>
                  <th>{c.note}</th>
                </tr>
              </thead>
              <tbody>
                {matches.map((match, index) => {
                  const listing = match.listing;
                  const amount = selected.intent === 'rent' ? priceLabel(listing.rent, 'rent', lang) : bahtCompact(listing.sale);
                  const rank = RANKS[index] ?? 'also';
                  return (
                    <tr key={listing.id}>
                      <td data-role="name">
                        <div className="desk-namecell">
                          <ListingPhoto src={listing.image} alt="" />
                          <div>
                            {listing.nameEn}
                            <div className="desk-meta">{bedroomLabel(listing.beds, lang)} · {listing.sqm} m²</div>
                            <div className="desk-meta desk-m-only">{amount} · {listing.stationEn}</div>
                          </div>
                        </div>
                      </td>
                      <td data-role="badge">{c.match[rank]}</td>
                      <td data-role="hide">{amount}</td>
                      <td data-role="hide">{listing.stationEn}</td>
                      <td data-role="hide" className="desk-wrap">{match.reasons.map((reason) => reasonText(reason, listing, selected, lang)).join(' · ')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {matches.length === 0 ? <p className="desk-empty">{c.match.none}</p> : null}
          </div>
        </div>
      ) : (
        <p className="desk-empty">{c.empty}</p>
      )}
    </div>
  );
}
