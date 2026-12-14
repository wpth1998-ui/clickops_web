'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import {
  AREAS,
  areaLabel,
  baht,
  bahtCompact,
  bedroomLabel,
  photo,
  type AreaId,
  type Intent,
  type Lang,
  type Listing,
} from '../model';
import { useDeskState } from '../store';

const MESSENGER = 'https://m.me/';
const LINE = 'https://line.me/';
const HERO = photo('photo-1545324418-cc1a3fa10c00');

type PriceBand = 'any' | 'low' | 'mid' | 'high';

const LINES: { id: string; areas: AreaId[]; name: Record<Lang, string>; stations: Record<Lang, string> }[] = [
  {
    id: 'sukhumvit',
    areas: ['ari', 'asok', 'sukhumvit', 'thonglor', 'ekkamai', 'onnut'],
    name: { en: 'BTS Sukhumvit line', my: 'BTS သုခူမစ်လိုင်း' },
    stations: { en: 'Ari, Asok, Phrom Phong, Thong Lo, Ekkamai, On Nut', my: 'အာရီ၊ အဆုတ်၊ Phrom Phong၊ Thong Lo၊ အက်ကမိုင်၊ On Nut' },
  },
  {
    id: 'silom',
    areas: ['silom', 'sathorn'],
    name: { en: 'BTS Silom line', my: 'BTS သီလုံလိုင်း' },
    stations: { en: 'Sala Daeng, Chong Nonsi', my: 'Sala Daeng၊ Chong Nonsi' },
  },
  {
    id: 'blue',
    areas: ['latphrao', 'rama9', 'asok'],
    name: { en: 'MRT Blue line', my: 'MRT အပြာလိုင်း' },
    stations: { en: 'Lat Phrao, Phra Ram 9, Sukhumvit', my: 'Lat Phrao၊ Phra Ram 9၊ Sukhumvit' },
  },
];

const copy = {
  my: {
    logo: 'ဘန်ကောက် အိမ်ခန်းများ',
    homes: 'အိမ်ခန်းများ',
    areas: 'ဧရိယာများ',
    how: 'လုပ်ပုံ',
    contact: 'ဆက်သွယ်ရန်',
    messenger: 'Messenger',
    menu: 'မီနူး',
    close: 'ပိတ်မယ်',
    hero: 'ဘန်ကောက်မှာ အိမ်ခန်းရှာမယ်',
    sub: 'သုခူမစ်၊ အာရီ၊ သီလုံ။ ငှားမယ်၊ ဝယ်မယ်။ မြန်မာလို ပြောလို့ရတယ်။',
    search: 'ရှာမယ်',
    area: 'နေရာ / BTS',
    anyArea: 'နေရာအားလုံး',
    rent: 'ငှား',
    buy: 'ဝယ်',
    price: 'ဈေး',
    anyPrice: 'ဈေးအားလုံး',
    rentLow: '၂၅,၀၀၀ အောက်',
    rentMid: '၂၅,၀၀၀–၄၅,၀၀၀',
    rentHigh: '၄၅,၀၀၀ အထက်',
    buyLow: '၈ သန်းအောက်',
    buyMid: '၈–၁၅ သန်း',
    buyHigh: '၁၅ သန်းအထက်',
    sample: 'နမူနာ',
    statHomes: 'လွတ်တဲ့အခန်း',
    statAreas: 'ဧရိယာ',
    statLines: 'BTS / MRT လိုင်း',
    featured: 'ရွေးထားတဲ့အခန်းများ',
    all: 'အားလုံး',
    ask: 'Messenger မှာ မေးရန်',
    month: '/လ',
    empty: 'ဒီစစ်ထုတ်မှုနဲ့ ကိုက်တဲ့အခန်း မရှိသေးပါ။',
    lineTitle: 'BTS / MRT အလိုက်',
    lineNote: 'ပုံမှန်ငှားဈေး',
    listings: 'အခန်း',
    howTitle: 'ဘယ်လိုလုပ်မလဲ',
    steps: [
      { t: 'ရှာမယ်', d: 'နေရာ၊ BTS နဲ့ ဘတ်ဂျက်ရွေးပါ။' },
      { t: 'ကြည့်ဖို့ ချိန်းမယ်', d: 'ကြည့်ချင်တဲ့နေ့ကို Messenger မှာ ပြောပါ။' },
      { t: 'စာချုပ်ချုပ်မယ်', d: 'စပေါ်ငွေ၊ စာချုပ်၊ TM30 ကို အတူစစ်ပါ။' },
    ],
    whyTitle: 'မြန်မာအေးဂျင့်နဲ့ ဘာလို့ရှာသင့်လဲ',
    why: [
      { t: 'မြန်မာလို ရှင်းပြတယ်', d: 'အခန်းအခြေအနေ၊ ဈေး၊ စည်းကမ်းကို မြန်မာလို ပြောပေးတယ်။' },
      { t: 'TM30 နဲ့ စာချုပ်', d: 'ငှားရင် TM30၊ ဝယ်ရင် စာချုပ်အဆင့်တွေကို လိုက်ပေးတယ်။' },
      { t: 'ပိုင်ရှင်နဲ့ ပြန်စစ်ထားတယ်', d: 'အခန်းလွတ်မှန်မမှန် ပိုင်ရှင်ကို မေးပြီးမှ ပြတယ်။' },
    ],
    checkTitle: 'စာရွက်အကျဉ်း',
    renter: 'ငှားသူ',
    buyer: 'ဝယ်သူ',
    renterBody: 'နိုင်ငံကူးလက်မှတ်၊ စာချုပ်၊ စပေါ်ငွေ ၂ လ၊ ပြီးရင် TM30 တင်ထားတဲ့ပြေစာယူပါ။',
    buyerBody: 'နိုင်ငံခြားသား ၄၉% ခွဲတမ်းပြည့်မပြည့်စစ်ပါ။ ငွေလွှဲ၊ FET ပုံစံ၊ ပြီးမှ မြေစာရင်းရုံးမှာ လွှဲမယ်။',
    quotesTitle: 'ပြောထားတာများ',
    quotes: [
      { name: 'မလှလှ', text: 'သုခူမစ်အခန်းကို မြန်မာလို ရှင်းပြပေးလို့ စပေါ်ငွေမချခင် စာချုပ်ဖတ်လို့ရတယ်။' },
      { name: 'ကိုမင်းသူ', text: 'BTS အနီးပဲ ရှာချင်တာ။ ၂ ခန်းပို့ပေးပြီး တစ်ခန်းပဲ သွားကြည့်ရတယ်။' },
      { name: 'ဒေါ်ခင်ခင်', text: 'TM30 ဘယ်သူတင်ရမလဲမသိဘူး။ အေးဂျင့်က ပိုင်ရှင်နဲ့ ချိတ်ပေးတယ်။' },
    ],
    faqTitle: 'မေးလေ့ရှိတာ',
    faqs: [
      { q: 'စပေါ်ငွေ ဘယ်လောက်လဲ။', a: 'အများအားဖြင့် ၂ လစာပါ။ ပြန်အပ်တဲ့အခါ ဘေလ်နဲ့ ပျက်စီးမှုနှုတ်ပြီး ပြန်ရတယ်။' },
      { q: 'TM30 ဆိုတာ ဘာလဲ။', a: 'နိုင်ငံခြားသား ဘယ်နေလဲဆိုတာ လူဝင်မှုကို အကြောင်းကြားတာပါ။ ပိုင်ရှင်က တင်လေ့ရှိတယ်။ ပြေစာယူထားပါ။' },
      { q: 'နိုင်ငံခြားသား ကွန်ဒိုဝယ်လို့ရလား။', a: 'ရတယ်။ ၄၉% ခွဲတမ်းမပြည့်သေးရင် ဝယ်လို့ရတယ်။ ငွေလွှဲနဲ့ FET လိုတယ်။' },
    ],
    cta: 'အခန်းမေးချင်ရင် စာပို့လိုက်ပါ',
    ctaSub: 'Messenger ဒါမှမဟုတ် LINE။ မြန်မာလို ရေးလို့ရတယ်။',
    line: 'LINE',
    foot: 'နမူနာစာမျက်နှာပါ။ တကယ်ရောင်းတာ မဟုတ်ပါ။',
    desk: 'Agent Desk',
  },
  en: {
    logo: 'Bangkok homes',
    homes: 'Homes',
    areas: 'Areas',
    how: 'How it works',
    contact: 'Contact',
    messenger: 'Messenger',
    menu: 'Menu',
    close: 'Close',
    hero: 'Find a home in Bangkok',
    sub: 'Sukhumvit, Ari, Silom. Rent or buy. Ask in Myanmar.',
    search: 'Search',
    area: 'Area / BTS',
    anyArea: 'All areas',
    rent: 'Rent',
    buy: 'Buy',
    price: 'Price',
    anyPrice: 'Any price',
    rentLow: 'Under 25,000',
    rentMid: '25,000–45,000',
    rentHigh: 'Over 45,000',
    buyLow: 'Under 8M',
    buyMid: '8–15M',
    buyHigh: 'Over 15M',
    sample: 'Sample',
    statHomes: 'Homes free now',
    statAreas: 'Areas',
    statLines: 'BTS / MRT lines',
    featured: 'Featured homes',
    all: 'All',
    ask: 'Ask on Messenger',
    month: '/ month',
    empty: 'No home matches this filter yet.',
    lineTitle: 'By BTS / MRT line',
    lineNote: 'Typical rent',
    listings: 'listings',
    howTitle: 'How it works',
    steps: [
      { t: 'Search', d: 'Pick an area, a station, and a budget.' },
      { t: 'Book a viewing', d: 'Tell us a day on Messenger.' },
      { t: 'Sign the contract', d: 'We check the deposit, the lease, and TM30 with you.' },
    ],
    whyTitle: 'Why a Myanmar agent',
    why: [
      { t: 'Explained in Myanmar', d: 'Price, rules, and the room, in Myanmar.' },
      { t: 'TM30 and the contract', d: 'TM30 for a rental. The quota and FET if you buy.' },
      { t: 'Checked with the owner', d: 'We ask the owner before we say a home is free.' },
    ],
    checkTitle: 'Papers, in short',
    renter: 'Renter',
    buyer: 'Buyer',
    renterBody: 'Passport, contract, about two months of deposit, then the TM30 receipt.',
    buyerBody: 'Check the 49% foreign quota. Transfer the money, get the FET form, then the Land Office.',
    quotesTitle: 'What people said',
    quotes: [
      { name: 'Ma Hla Hla', text: 'They explained the Sukhumvit flat in Myanmar, so I read the lease before paying.' },
      { name: 'Ko Min Thu', text: 'I only wanted a place by BTS. They sent two, and I viewed one.' },
      { name: 'Daw Khin Khin', text: 'I did not know who files TM30. The agent asked the owner.' },
    ],
    faqTitle: 'Common questions',
    faqs: [
      { q: 'How much is the deposit?', a: 'Usually two months. It comes back after bills and damage are taken off.' },
      { q: 'What is TM30?', a: 'It tells immigration where a foreigner stays. The owner usually files it. Keep the receipt.' },
      { q: 'Can a foreigner buy a condo?', a: 'Yes, if the 49% foreign quota is still open. You need the transfer and the FET form.' },
    ],
    cta: 'Message us about a home',
    ctaSub: 'Messenger or LINE. Myanmar is fine.',
    line: 'LINE',
    foot: 'Sample page. Not a live offer.',
    desk: 'Agent Desk',
  },
} as const;

function inBand(listing: Listing, intent: Intent, band: PriceBand) {
  if (band === 'any') return true;
  const price = intent === 'rent' ? listing.rent : listing.sale;
  if (intent === 'rent') {
    if (band === 'low') return price < 25000;
    if (band === 'mid') return price >= 25000 && price <= 45000;
    return price > 45000;
  }
  if (band === 'low') return price < 8_000_000;
  if (band === 'mid') return price >= 8_000_000 && price <= 15_000_000;
  return price > 15_000_000;
}

export function PublicSite() {
  const { listings } = useDeskState();
  const [lang, setLang] = useState<Lang>('my');
  const [menu, setMenu] = useState(false);
  const [intent, setIntent] = useState<Intent>('rent');
  const [area, setArea] = useState<AreaId | 'all'>('all');
  const [band, setBand] = useState<PriceBand>('any');
  const [openCheck, setOpenCheck] = useState<'renter' | 'buyer' | null>('renter');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const t = copy[lang];
  const available = listings.filter((item) => item.status === 'available');

  const shown = available.filter((item) => (area === 'all' || item.area === area) && inBand(item, intent, band));

  const lines = LINES.map((line) => {
    const homes = available.filter((item) => line.areas.includes(item.area));
    const rents = homes.map((item) => item.rent);
    const low = rents.length ? Math.min(...rents) : 0;
    const high = rents.length ? Math.max(...rents) : 0;
    return { ...line, count: homes.length, low, high };
  });

  const closeMenu = () => setMenu(false);

  return (
    <div className="site" lang={lang}>
      <header className="site-nav">
        <a className="site-logo" href="#top">{t.logo}</a>
        <nav className="site-links" aria-label={t.logo}>
          <a href="#listings">{t.homes}</a>
          <a href="#areas">{t.areas}</a>
          <a href="#how">{t.how}</a>
          <a href="#contact">{t.contact}</a>
        </nav>
        <div className="site-nav-end">
          <a className="site-cta" href={MESSENGER} target="_blank" rel="noreferrer">{t.messenger}</a>
          <div className="site-lang" role="group" aria-label="Language">
            <button type="button" className={lang === 'my' ? 'is-on' : undefined} aria-pressed={lang === 'my'} onClick={() => setLang('my')}>မြန်မာ</button>
            <button type="button" className={lang === 'en' ? 'is-on' : undefined} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </div>
          <button type="button" className="site-burger" aria-expanded={menu} aria-label={menu ? t.close : t.menu} onClick={() => setMenu((value) => !value)}>
            {menu ? <X className="desk-icon" /> : <Menu className="desk-icon" />}
          </button>
        </div>
      </header>
      {menu ? (
        <div className="site-sheet">
          <a href="#listings" onClick={closeMenu}>{t.homes}</a>
          <a href="#areas" onClick={closeMenu}>{t.areas}</a>
          <a href="#how" onClick={closeMenu}>{t.how}</a>
          <a href="#contact" onClick={closeMenu}>{t.contact}</a>
        </div>
      ) : null}

      <main id="top">
        <section className="site-hero">
          <div className="site-hero-copy">
            <h1>{t.hero}</h1>
            <p>{t.sub}</p>
            <form
              className="site-search"
              onSubmit={(event) => {
                event.preventDefault();
                const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                document.getElementById('listings')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
              }}
            >
              <label>
                <span>{t.area}</span>
                <select value={area} onChange={(event) => setArea(event.target.value as AreaId | 'all')}>
                  <option value="all">{t.anyArea}</option>
                  {AREAS.map((item) => (
                    <option key={item.id} value={item.id}>{areaLabel(item.id, lang)}</option>
                  ))}
                </select>
              </label>
              <div className="site-toggle" role="group" aria-label={t.rent}>
                <button type="button" className={intent === 'rent' ? 'is-on' : undefined} onClick={() => { setIntent('rent'); setBand('any'); }}>{t.rent}</button>
                <button type="button" className={intent === 'buy' ? 'is-on' : undefined} onClick={() => { setIntent('buy'); setBand('any'); }}>{t.buy}</button>
              </div>
              <label>
                <span>{t.price}</span>
                <select value={band} onChange={(event) => setBand(event.target.value as PriceBand)}>
                  <option value="any">{t.anyPrice}</option>
                  <option value="low">{intent === 'rent' ? t.rentLow : t.buyLow}</option>
                  <option value="mid">{intent === 'rent' ? t.rentMid : t.buyMid}</option>
                  <option value="high">{intent === 'rent' ? t.rentHigh : t.buyHigh}</option>
                </select>
              </label>
              <button className="site-cta" type="submit">{t.search}</button>
            </form>
            <dl className="site-stats">
              <div><dt>{t.statHomes}</dt><dd>{available.length}</dd><small>{t.sample}</small></div>
              <div><dt>{t.statAreas}</dt><dd>{AREAS.length}</dd><small>{t.sample}</small></div>
              <div><dt>{t.statLines}</dt><dd>{LINES.length}</dd><small>{t.sample}</small></div>
            </dl>
          </div>
          <div className="site-hero-photo">
            <Image src={HERO} alt="Bangkok condominium towers" fill priority quality={75} sizes="(max-width: 800px) 100vw, 50vw" />
          </div>
        </section>

        <section id="listings" className="site-section">
          <div className="site-section-head">
            <h2>{t.featured}</h2>
            <span className="site-sample">{t.sample}</span>
          </div>
          <div className="site-chips">
            <button type="button" className={clsx(area === 'all' && 'is-on')} onClick={() => setArea('all')}>{t.all}</button>
            <button type="button" className={clsx(intent === 'rent' && 'is-on')} onClick={() => { setIntent('rent'); setBand('any'); }}>{t.rent}</button>
            <button type="button" className={clsx(intent === 'buy' && 'is-on')} onClick={() => { setIntent('buy'); setBand('any'); }}>{t.buy}</button>
            {(['sukhumvit', 'ari', 'silom', 'thonglor', 'asok', 'rama9'] as AreaId[]).map((id) => (
              <button key={id} type="button" className={clsx(area === id && 'is-on')} onClick={() => setArea(id)}>{areaLabel(id, lang)}</button>
            ))}
          </div>
          {shown.length === 0 ? <p className="site-empty">{t.empty}</p> : null}
          <div className="site-grid">
            {shown.map((listing) => (
              <article key={listing.id} className="site-card">
                <div className="site-card-photo">
                  <Image src={listing.image} alt={listing.nameEn} fill quality={75} sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <div className="site-card-body">
                  <h3>{listing.nameEn}</h3>
                  <p className="site-price">
                    {intent === 'rent' ? baht(listing.rent) : bahtCompact(listing.sale)}
                    <span>{intent === 'rent' ? t.month : ''}</span>
                  </p>
                  <p className="site-meta">{bedroomLabel(listing.beds, lang)} · {listing.sqm} m²</p>
                  <p className="site-meta">{listing.stationEn}</p>
                  <a className="site-ask" href={MESSENGER} target="_blank" rel="noreferrer">{t.ask}</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="areas" className="site-section">
          <h2>{t.lineTitle}</h2>
          <div className="site-lines">
            {lines.map((line) => (
              <article key={line.id} className="site-line">
                <div>
                  <h3>{line.name[lang]}</h3>
                  <p>{line.stations[lang]}</p>
                </div>
                <p className="site-line-rent">
                  <span>{t.lineNote}</span>
                  {line.count ? `${baht(line.low)} – ${baht(line.high)}` : '—'}
                </p>
                <p className="site-line-count">{line.count} {t.listings}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="site-section">
          <h2>{t.howTitle}</h2>
          <ol className="site-steps">
            {t.steps.map((step, index) => (
              <li key={step.t}>
                <span>0{index + 1}</span>
                <h3>{step.t}</h3>
                <p>{step.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="site-section">
          <h2>{t.whyTitle}</h2>
          <div className="site-why">
            {t.why.map((item) => (
              <article key={item.t}>
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="site-section">
          <h2>{t.checkTitle}</h2>
          <div className="site-acc">
            {(['renter', 'buyer'] as const).map((key) => (
              <div key={key}>
                <button type="button" aria-expanded={openCheck === key} onClick={() => setOpenCheck(openCheck === key ? null : key)}>
                  {key === 'renter' ? t.renter : t.buyer}
                </button>
                {openCheck === key ? <p>{key === 'renter' ? t.renterBody : t.buyerBody}</p> : null}
              </div>
            ))}
          </div>
        </section>

        <section className="site-section">
          <div className="site-section-head">
            <h2>{t.quotesTitle}</h2>
            <span className="site-sample">{t.sample}</span>
          </div>
          <div className="site-quotes">
            {t.quotes.map((quote) => (
              <blockquote key={quote.name}>
                <p>{quote.text}</p>
                <footer>{quote.name} <span>{t.sample}</span></footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="site-section">
          <h2>{t.faqTitle}</h2>
          <div className="site-acc">
            {t.faqs.map((item, index) => (
              <div key={item.q}>
                <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>{item.q}</button>
                {openFaq === index ? <p>{item.a}</p> : null}
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="site-band">
          <h2>{t.cta}</h2>
          <p>{t.ctaSub}</p>
          <div>
            <a className="site-cta" href={MESSENGER} target="_blank" rel="noreferrer">{t.messenger}</a>
            <a className="site-line-btn" href={LINE} target="_blank" rel="noreferrer">{t.line}</a>
          </div>
        </section>
      </main>

      <footer className="site-foot">
        <span>{t.logo}</span>
        <span>{t.foot}</span>
        <Link href="/demo/agent-desk">{t.desk}</Link>
      </footer>
    </div>
  );
}
