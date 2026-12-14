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
import { FilterNote, ListingPhoto, PageHead, StatusPill, useCopy, useLang } from '../ui';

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
      {shown.length === 0 ? <p className="desk-empty">{c.empty}</p> : null}
      <div className="desk-grid-3">
        {shown.map((listing, index) => {
          const stale = isStale(listing.lastChecked);
          const agent = TEAM.find((item) => item.id === listing.agentId);
          const title = lang === 'my' ? listing.nameMy : listing.nameEn;
          return (
            <article key={listing.id} className="desk-card desk-card-hover">
              <div style={{ position: 'relative' }}>
                <ListingPhoto src={listing.image} alt={`${title}, ${areaLabel(listing.area, lang)}`} priority={index < 3} />
                <span className="desk-flag"><StatusPill status={listing.status} /></span>
                {stale ? <span className="desk-flag desk-flag-right desk-pill is-stale">{c.stale}</span> : null}
              </div>
              <div className="desk-listing-body">
                <h2>{title}</h2>
                <p className="desk-meta">{c.listings.unit} {listing.unit} · {bedroomLabel(listing.beds, lang)} · {listing.sqm} m²</p>
                <p className="desk-money">
                  <span className="desk-num desk-money-num">{baht(listing.rent)}</span>
                  <span className="desk-muted">{c.month}</span>
                </p>
                <p className="desk-meta">{bahtCompact(listing.sale)} {c.sale}</p>
                <p className="desk-meta">{areaLabel(listing.area, lang)} · {lang === 'my' ? listing.stationMy : listing.stationEn}</p>
                <p className="desk-meta">{agent ? personName(agent, lang) : ''}</p>
                <div className="desk-actions">
                  <select
                    className="desk-select"
                    aria-label={c.status}
                    value={listing.status}
                    onChange={(event) => patchListing(listing.id, { status: event.target.value as ListingStatus })}
                  >
                    <option value="available">{c.available}</option>
                    <option value="rented">{c.rented}</option>
                    <option value="sold">{c.sold}</option>
                  </select>
                  <button type="button" className="desk-btn desk-btn-tiny desk-btn-quiet" onClick={() => patchListing(listing.id, { lastChecked: DEMO_DAY })}>
                    {c.recheck}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
