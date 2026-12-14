'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AREAS,
  areaLabel,
  bedroomLabel,
  type AreaId,
  type Intent,
} from '../model';
import { useDeskState, setLang } from '../store';
import { copy } from '../copy';
import { ListingPhoto, ProBadge, StatusPill } from '../ui';

export function PublicSite() {
  const { lang, listings } = useDeskState();
  const c = copy[lang];
  const [intent, setIntent] = useState<Intent>('rent');
  const [area, setArea] = useState<AreaId | 'all'>('all');
  const [showTaken, setShowTaken] = useState(false);
  const shown = listings.filter((listing) => {
    if (!showTaken && listing.status !== 'available') return false;
    if (area !== 'all' && listing.area !== area) return false;
    return true;
  });

  return (
    <div className="desk-public">
      <header className="desk-public-bar">
        <Link href="/demo/agent-desk/site" className="desk-brand" style={{ color: 'inherit' }}>
          <span className="desk-mark" aria-hidden="true" style={{ color: '#8a7049', borderColor: 'rgba(138,112,73,0.45)' }}>မ</span>
          <span>
            <span className="desk-brand-name">{c.brand}</span>
            <span className="desk-brand-sub">{c.site.from}</span>
          </span>
        </Link>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Link href="/demo/agent-desk" className="desk-btn desk-btn-quiet desk-btn-tiny">{c.backToDesk}</Link>
          <div className="desk-lang" role="group" aria-label={c.langLabel}>
            <button type="button" className={lang === 'en' ? 'is-on' : undefined} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            <button type="button" className={lang === 'my' ? 'is-on' : undefined} aria-pressed={lang === 'my'} onClick={() => setLang('my')}>မြန်မာ</button>
          </div>
        </div>
      </header>
      <main id="main-content" className="desk-public-main">
        <section className="desk-hero">
          <p className="desk-kicker">{c.site.kicker} <ProBadge /></p>
          <h1 className="desk-h1">{c.site.title}</h1>
          <p className="desk-lede">{c.site.lede}</p>
        </section>
        <div className="desk-filters">
          <button type="button" className={intent === 'rent' ? 'desk-btn desk-btn-tiny' : 'desk-btn desk-btn-tiny desk-btn-quiet'} onClick={() => setIntent('rent')}>{c.rent}</button>
          <button type="button" className={intent === 'buy' ? 'desk-btn desk-btn-tiny' : 'desk-btn desk-btn-tiny desk-btn-quiet'} onClick={() => setIntent('buy')}>{c.buy}</button>
          <button type="button" className={area === 'all' ? 'desk-btn desk-btn-tiny' : 'desk-btn desk-btn-tiny desk-btn-quiet'} onClick={() => setArea('all')}>{c.all}</button>
          {AREAS.map((item) => (
            <button key={item.id} type="button" className={area === item.id ? 'desk-btn desk-btn-tiny' : 'desk-btn desk-btn-tiny desk-btn-quiet'} onClick={() => setArea(item.id)}>
              {lang === 'my' ? item.my : item.en}
            </button>
          ))}
          <label className="desk-checkline">
            <input type="checkbox" checked={showTaken} onChange={(event) => setShowTaken(event.target.checked)} />
            {c.site.showTaken}
          </label>
        </div>
        {shown.length === 0 ? <p className="desk-empty">{c.empty}</p> : null}
        <div className="desk-grid-3">
          {shown.map((listing, index) => {
            const title = lang === 'my' ? listing.nameMy : listing.nameEn;
            const price = intent === 'rent'
              ? `฿${listing.rent.toLocaleString('en-US')}`
              : `฿${(listing.sale / 1_000_000).toFixed(1)}M`;
            return (
              <article key={listing.id} className="desk-card desk-card-hover">
                <div style={{ position: 'relative' }}>
                  <ListingPhoto src={listing.image} alt={`${title}, ${areaLabel(listing.area, lang)}, ${lang === 'my' ? listing.stationMy : listing.stationEn}`} priority={index < 2} />
                  {listing.status !== 'available' ? <span className="desk-flag"><StatusPill status={listing.status} /></span> : null}
                </div>
                <div className="desk-listing-body">
                  <h2>{title}</h2>
                  <p className="desk-num desk-money-num">{price}</p>
                  <p className="desk-meta">{intent === 'rent' ? c.month : c.sale}</p>
                  <p className="desk-meta">{bedroomLabel(listing.beds, lang)} · {listing.sqm} m²</p>
                  <p className="desk-meta">{areaLabel(listing.area, lang)} · {lang === 'my' ? listing.stationMy : listing.stationEn}</p>
                </div>
              </article>
            );
          })}
        </div>
        <footer className="desk-public-foot">
          <p>{c.samplePublic}</p>
          <p>{c.sample}</p>
        </footer>
      </main>
    </div>
  );
}
