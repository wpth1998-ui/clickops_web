'use client';

import { useState } from 'react';
import {
  AREAS,
  DEMO_DAY,
  areaLabel,
  bedroomLabel,
  isStale,
  baht,
  bahtCompact,
  personName,
  type AreaId,
  type ListingStatus,
} from '../model';
import { useScope } from '../scope';
import { TEAM } from '../seed';
import { patchListing } from '../store';
import { FilterNote, ListingPhoto, PageHead, RowMenu, StatusPill, useCopy, useLang } from '../ui';

export function ListingsScreen() {
  const { listings } = useScope();
  const lang = useLang();
  const c = useCopy();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<ListingStatus | 'all'>('all');
  const [area, setArea] = useState<AreaId | 'all'>('all');
  const [staleOnly, setStaleOnly] = useState(false);
  const needle = query.trim().toLowerCase();
  const shown = listings.filter((listing) => {
    if (status !== 'all' && listing.status !== status) return false;
    if (area !== 'all' && listing.area !== area) return false;
    if (staleOnly && !isStale(listing.lastChecked)) return false;
    if (!needle) return true;
    const name = `${listing.nameEn} ${listing.nameMy} ${listing.unit} ${listing.stationEn} ${listing.stationMy}`.toLowerCase();
    return name.includes(needle);
  });

  return (
    <div>
      <PageHead kicker={c.listings.kicker} title={c.listings.title} lede={c.listings.lede} />
      <FilterNote />
      <div className="desk-filters">
        <input className="desk-field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={c.search} aria-label={c.search} />
        <select className="desk-select" value={status} onChange={(event) => setStatus(event.target.value as ListingStatus | 'all')} aria-label={c.status}>
          <option value="all">{c.listings.allStatus}</option>
          <option value="available">{c.available}</option>
          <option value="rented">{c.rented}</option>
          <option value="sold">{c.sold}</option>
        </select>
        <select className="desk-select" value={area} onChange={(event) => setArea(event.target.value as AreaId | 'all')} aria-label={c.area}>
          <option value="all">{c.all}</option>
          {AREAS.map((item) => (
            <option key={item.id} value={item.id}>{lang === 'my' ? item.my : item.en}</option>
          ))}
        </select>
        <label className="desk-checkline">
          <input type="checkbox" checked={staleOnly} onChange={(event) => setStaleOnly(event.target.checked)} />
          {c.listings.staleOnly}
        </label>
      </div>
      <div className="desk-table-wrap">
        <table className="desk-table">
          <thead>
            <tr>
              <th>{c.listings.title}</th>
              <th>{c.listings.unit}</th>
              <th>{c.area}</th>
              <th>{c.station}</th>
              <th>{c.rent}</th>
              <th>{c.sale}</th>
              <th>{c.status}</th>
              <th>{c.agent}</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((listing) => {
              const stale = isStale(listing.lastChecked);
              const agent = TEAM.find((item) => item.id === listing.agentId);
              return (
                <tr key={listing.id}>
                  <td data-role="name">
                    <div className="desk-namecell">
                      <ListingPhoto src={listing.image} alt="" />
                      <div>
                        {listing.nameEn}
                        <div className="desk-meta">{bedroomLabel(listing.beds, lang)} · {listing.sqm} m²</div>
                        <div className="desk-meta desk-m-only">{baht(listing.rent)} · {areaLabel(listing.area, lang)} · {listing.stationEn}</div>
                      </div>
                    </div>
                  </td>
                  <td data-role="hide">{listing.unit}</td>
                  <td data-role="hide">{areaLabel(listing.area, lang)}</td>
                  <td data-role="hide">{listing.stationEn}</td>
                  <td data-role="hide">{baht(listing.rent)}</td>
                  <td data-role="hide">{bahtCompact(listing.sale)}</td>
                  <td data-role="badge">
                    <div className="desk-inline">
                      <StatusPill status={listing.status} />
                      {stale ? <span className="desk-badge"><i className="desk-dot is-amber" aria-hidden="true" />{c.stale}</span> : null}
                      <RowMenu label={c.more}>
                        <label className="desk-stack">
                          {c.status}
                          <select className="desk-select" aria-label={c.status} value={listing.status} onChange={(event) => patchListing(listing.id, { status: event.target.value as ListingStatus })}>
                            <option value="available">{c.available}</option>
                            <option value="rented">{c.rented}</option>
                            <option value="sold">{c.sold}</option>
                          </select>
                        </label>
                        <button type="button" className="desk-btn desk-btn-tiny" onClick={() => patchListing(listing.id, { lastChecked: DEMO_DAY })}>{c.recheck}</button>
                      </RowMenu>
                    </div>
                  </td>
                  <td data-role="hide">{agent ? personName(agent, lang) : ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {shown.length === 0 ? <p className="desk-empty">{c.empty}</p> : null}
      </div>
    </div>
  );
}
