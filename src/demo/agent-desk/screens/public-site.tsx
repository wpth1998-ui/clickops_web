'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  Bath,
  BedDouble,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileCheck,
  Heart,
  Landmark,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Search,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';
import { AREAS, areaLabel, baht, bahtCompact, photo, type AreaId, type Lang } from '../model';

const MESSENGER = 'https://m.me/';
const LINE = 'https://line.me/';
const HERO = photo('photo-1545324418-cc1a3fa10c00');
const VIDEO = photo('photo-1616594039964-ae9021a400a0');
const PORTRAIT = photo('photo-1573496359142-b8d87734a5a2');

type Kind = 'any' | 'rent' | 'buy';
type Band = 'any' | 'low' | 'mid' | 'high';
type Beds = 'any' | '0' | '1' | '2' | '3';
type Badge = 'new' | 'exclusive' | 'hot';

type Home = {
  id: string;
  name: string;
  area: AreaId;
  station: string;
  rent: number;
  sale: number;
  beds: number;
  baths: number;
  sqm: number;
  image: string;
  badge: Badge;
};

const HOMES: Home[] = [
  { id: 'estelle', name: 'Estelle Residence', area: 'sukhumvit', station: 'BTS Phrom Phong', rent: 38000, sale: 9800000, beds: 1, baths: 1, sqm: 45, image: photo('photo-1536376072261-38c75010e6c9'), badge: 'exclusive' },
  { id: 'tela', name: 'Tela House', area: 'thonglor', station: 'BTS Thong Lo', rent: 62000, sale: 15500000, beds: 2, baths: 2, sqm: 68, image: photo('photo-1586023492125-27b2c045efd7'), badge: 'hot' },
  { id: 'ari', name: 'Ari Courtyard', area: 'ari', station: 'BTS Ari', rent: 24000, sale: 7200000, beds: 1, baths: 1, sqm: 36, image: photo('photo-1493809842364-78817add7ffb'), badge: 'new' },
  { id: 'rama', name: 'Rama Nine Pavilion', area: 'rama9', station: 'MRT Phra Ram 9', rent: 19000, sale: 4900000, beds: 1, baths: 1, sqm: 32, image: photo('photo-1502672260266-1c1ef2d93688'), badge: 'new' },
  { id: 'asok', name: 'Asok Park', area: 'asok', station: 'BTS Asok', rent: 45000, sale: 12500000, beds: 2, baths: 2, sqm: 58, image: photo('photo-1618220179428-22790b461013'), badge: 'exclusive' },
  { id: 'phrom', name: 'Phrom Phong House', area: 'sukhumvit', station: 'BTS Phrom Phong', rent: 28000, sale: 8900000, beds: 1, baths: 1, sqm: 42, image: photo('photo-1567767292278-a4f21aa2d36e'), badge: 'hot' },
  { id: 'ekkamai', name: 'Ekkamai Garden', area: 'ekkamai', station: 'BTS Ekkamai', rent: 30000, sale: 8100000, beds: 1, baths: 1, sqm: 38, image: photo('photo-1522708323590-d24dbb6b0267'), badge: 'new' },
  { id: 'lat', name: 'Lat Phrao Court', area: 'latphrao', station: 'MRT Lat Phrao', rent: 15000, sale: 3500000, beds: 0, baths: 1, sqm: 28, image: photo('photo-1484154218962-a197022b5858'), badge: 'new' },
  { id: 'pavilion', name: 'Thonglor Pavilion', area: 'thonglor', station: 'BTS Thong Lo', rent: 85000, sale: 22000000, beds: 3, baths: 3, sqm: 110, image: photo('photo-1502672023488-70e25813eb80'), badge: 'exclusive' },
  { id: 'sathorn', name: 'Sathorn Quiet', area: 'sathorn', station: 'BTS Chong Nonsi', rent: 40000, sale: 11000000, beds: 2, baths: 2, sqm: 64, image: photo('photo-1615873968403-89e068629265'), badge: 'hot' },
  { id: 'sala', name: 'Sala Daeng Suite', area: 'silom', station: 'BTS Sala Daeng', rent: 32000, sale: 6800000, beds: 1, baths: 1, sqm: 40, image: photo('photo-1615874959474-d609969a20ed'), badge: 'new' },
  { id: 'onnut', name: 'Onnut Reach', area: 'onnut', station: 'BTS On Nut', rent: 16000, sale: 3900000, beds: 1, baths: 1, sqm: 30, image: photo('photo-1556912173-46c336c7fd55'), badge: 'new' },
];

const NEIGHBORHOODS: { id: AreaId; image: string }[] = [
  { id: 'sukhumvit', image: photo('photo-1494145904049-0dca59b4bbad') },
  { id: 'thonglor', image: photo('photo-1448630360428-65456885c650') },
  { id: 'silom', image: photo('photo-1460317442991-0ec209397118') },
  { id: 'ari', image: photo('photo-1600210492486-724fe5c67fb0') },
];

const PARTNERS = ['Aureum', 'Kinnari', 'Meru & Co', 'Atelier 49', 'Nila'];

const copy = {
  my: {
    logo: ['ဘန်ကောက်', 'အိမ်ခန်းများ'],
    homes: 'အိမ်ခန်းများ',
    areas: 'ဧရိယာများ',
    agent: 'အေးဂျင့်',
    faq: 'မေးခွန်း',
    contact: 'ဆက်သွယ်ရန်',
    phone: '+66 2 000 1248',
    menu: 'မီနူး',
    close: 'ပိတ်မယ်',
    hero: ['ဘန်ကောက်မှာ', 'အိမ်ခန်းရှာမယ်'],
    sub: 'သုခူမစ်၊ သုန်လို၊ သီလုံ။ ငှားမယ်၊ ဝယ်မယ်။ မြန်မာလို ပြောလို့ရတယ်။',
    book: 'ကြည့်ဖို့ ချိန်းမယ်',
    explore: 'အိမ်ခန်းများ ကြည့်ရန်',
    partners: 'ပူးတွဲကုမ္ပဏီများ (နမူနာ)',
    loc: 'နေရာ',
    anyArea: 'နေရာအားလုံး',
    type: 'အမျိုးအစား',
    anyType: 'အားလုံး',
    rent: 'ငှားရန်',
    buy: 'ဝယ်ရန်',
    price: 'ဈေးနှုန်း',
    anyPrice: 'ဈေးအားလုံး',
    rentLow: '၂၅,၀၀၀ အောက်',
    rentMid: '၂၅,၀၀၀–၄၅,၀၀၀',
    rentHigh: '၄၅,၀၀၀ အထက်',
    buyLow: '၈ သန်းအောက်',
    buyMid: '၈–၁၅ သန်း',
    buyHigh: '၁၅ သန်းအထက်',
    beds: 'အိပ်ခန်း',
    anyBeds: 'မရွေး',
    studio: 'စတူဒီယို',
    bed1: '၁ ခန်း',
    bed2: '၂ ခန်း',
    bed3: '၃ ခန်းနှင့်အထက်',
    search: 'ရှာမယ်',
    featuredEyebrow: 'ရွေးချယ်ထားသော',
    featured: ['ရွေးထားတဲ့', 'အိမ်ခန်းများ'],
    featuredSub: 'ကွန်ဒိုအခန်းတွေပါ။ ဈေးက နမူနာပါ။',
    sample: 'နမူနာ',
    viewAll: 'အားလုံးကြည့်ရန်',
    showLess: 'အနည်းငယ်ပြရန်',
    empty: 'ဒီစစ်ထုတ်မှုနဲ့ ကိုက်တဲ့အခန်း မရှိသေးပါ။',
    month: '/လ',
    save: 'သိမ်းမယ်',
    saved: 'သိမ်းပြီး',
    badges: { new: 'အသစ်', exclusive: 'သီးသန့်', hot: 'လူကြိုက်များ' },
    agentEyebrow: 'အေးဂျင့်',
    agentName: ['မသီရိ', 'အောင်'],
    agentRole: 'အကြီးတန်း အေးဂျင့်',
    agentBio: 'ဘန်ကောက်ကွန်ဒိုကို မြန်မာလို ရှင်းပြတယ်။ အခန်းလွတ်၊ စာချုပ်၊ TM30 ကို ပိုင်ရှင်နဲ့ ပြန်စစ်ပြီးမှ ပြောတယ်။',
    agentMore: 'သုခူမစ်နဲ့ သီလုံကို အဓိက လိုက်ပေးတယ်။ ကြည့်ချင်တဲ့နေ့ကို Messenger မှာ ပြောနိုင်တယ်။',
    viewProfile: 'ပရိုဖိုင်ကြည့်ရန်',
    hideProfile: 'ပရိုဖိုင်ပိတ်မယ်',
    stats: [
      { n: '၈၆', l: 'အခန်းရှာပေးပြီး' },
      { n: '၉', l: 'နှစ် အတွေ့အကြုံ' },
      { n: '၁၂၀', l: 'တစ်လ ကြည့်ရှုမှု' },
      { n: '၄', l: 'BTS / MRT လိုင်း' },
    ],
    areaEyebrow: 'ဧရိယာ',
    areaTitle: ['BTS အလိုက်', 'နေရာများ'],
    areaSub: 'ဘူတာအနီး ကွန်ဒိုတွေပါ။ မြေပုံက နမူနာပါ။',
    viewAreas: 'ဧရိယာအားလုံး',
    mapTitle: 'ဘန်ကောက် မြေပုံ',
    mapNote: 'ပင်က နေရာပြခြင်းပါ။ မြေပုံဝန်ဆောင်မှု မသုံးပါ။',
    quoteEyebrow: 'ဖောက်သည်',
    quoteTitle: ['ဘာပြောထားလဲ'],
    quote: 'သုခူမစ်အခန်းကို မြန်မာလို ရှင်းပြပေးလို့ စပေါ်ငွေမချခင် စာချုပ်ဖတ်လို့ရတယ်။',
    quoteName: 'မလှလှ',
    quoteRole: 'ငှားသူ',
    play: 'ဗီဒီယို နမူနာ',
    videoTitle: ['ကွန်ဒို', 'ဗီဒီယို နမူနာ'],
    videoBody: 'ဖွင့်ကြည့်လို့ မရသေးပါ။ ဓာတ်ပုံနမူနာပဲ ပြထားတယ်။',
    investEyebrow: 'ဝယ်ယူမှု',
    investTitle: ['ဘန်ကောက်မှာ', 'ဝယ်မယ်ဆိုရင်'],
    invest: [
      { t: '၄၉% ခွဲတမ်း', d: 'နိုင်ငံခြားသား ခွဲတမ်း မပြည့်သေးမှ ဝယ်လို့ရတယ်။' },
      { t: 'FET ပုံစံ', d: 'ငွေလွှဲပြေစာကို ဘဏ်မှာ တောင်းထားပါ။' },
      { t: 'မြေစာရင်းရုံး', d: 'လွှဲပြောင်းတာကို ရုံးမှာ အတူသွားနိုင်တယ်။' },
    ],
    investCta: 'ဝယ်မည့်အကြောင်း မေးမယ်',
    faqEyebrow: 'မေးခွန်း',
    faqTitle: ['မေးလေ့ရှိတာ'],
    faqSub: 'ငှားသူ၊ ဝယ်သူ နှစ်မျိုးလုံးအတွက် အကျဉ်းပါ။',
    faqs: [
      { q: 'စပေါ်ငွေ ဘယ်လောက်လဲ။', a: 'အများအားဖြင့် ၂ လစာပါ။ ပြန်အပ်တဲ့အခါ ဘေလ်နဲ့ ပျက်စီးမှုနှုတ်ပြီး ပြန်ရတယ်။' },
      { q: 'TM30 ဆိုတာ ဘာလဲ။', a: 'နိုင်ငံခြားသား ဘယ်နေလဲဆိုတာ လူဝင်မှုကို အကြောင်းကြားတာပါ။ ပိုင်ရှင်က တင်လေ့ရှိတယ်။ ပြေစာယူထားပါ။' },
      { q: 'စာချုပ်မှာ ဘာကြည့်ရမလဲ။', a: 'ငှားကာလ၊ စပေါ်ငွေ၊ ပြုပြင်စရိတ် ဘယ်သူပေးမလဲ။ မြန်မာလို ပြန်ရှင်းပေးတယ်။' },
      { q: 'နိုင်ငံခြားသား ကွန်ဒိုဝယ်လို့ရလား။', a: 'ရတယ်။ ၄၉% ခွဲတမ်းမပြည့်သေးရင် ဝယ်လို့ရတယ်။ ငွေလွှဲနဲ့ FET လိုတယ်။' },
      { q: 'FET ဆိုတာ ဘာလဲ။', a: 'နိုင်ငံခြားငွေ လွှဲထားကြောင်း ဘဏ်ထုတ်ပေးတဲ့ ပုံစံပါ။ မြေစာရင်းမှာ လိုတတ်တယ်။' },
      { q: 'ကြည့်ဖို့ ဘယ်လိုချိန်းမလဲ။', a: 'Messenger မှာ နေ့နဲ့ အခန်းအမည် ပို့ပါ။ အေးဂျင့်က ပြန်ချိန်းပေးတယ်။' },
    ],
    viewFaqs: 'မေးခွန်းအားလုံး',
    cta: ['အိမ်ရှာဖို့ အဆင်သင့်လား'],
    ctaSub: 'Messenger ဒါမှမဟုတ် LINE။ မြန်မာလို ရေးလို့ရတယ်။',
    messenger: 'Messenger',
    line: 'LINE',
    footBlurb: 'ဘန်ကောက်ကွန်ဒိုကို မြန်မာလို ရှာပေးတဲ့ နမူနာစာမျက်နှာပါ။',
    cols: {
      properties: 'အိမ်ခန်းများ',
      guide: 'ငှား / ဝယ်',
      company: 'ကုမ္ပဏီ',
      news: 'သတင်းလွှာ',
    },
    newsHint: 'အခန်းအသစ် နမူနာပဲ။ မပို့ပါ။',
    newsPlaceholder: 'အီးမေးလ်',
    newsSend: 'ပို့မယ်',
    newsDone: 'မှတ်ထားပါတယ်။ နမူနာပါ။',
    foot: 'နမူနာစာမျက်နှာပါ။ တကယ်ရောင်းတာ မဟုတ်ပါ။',
    desk: 'Agent Desk',
    guideLinks: ['စပေါ်ငွေ', 'TM30', 'စာချုပ်', '၄၉% ခွဲတမ်း'],
  },
  en: {
    logo: ['Bangkok', 'Homes'],
    homes: 'Homes',
    areas: 'Areas',
    agent: 'Agent',
    faq: 'FAQ',
    contact: 'Contact',
    phone: '+66 2 000 1248',
    menu: 'Menu',
    close: 'Close',
    hero: ['Find a home', 'in Bangkok'],
    sub: 'Sukhumvit, Thonglor, Silom. Rent or buy, in Myanmar.',
    book: 'Book a viewing',
    explore: 'Explore homes',
    partners: 'Partner developers (sample)',
    loc: 'Location',
    anyArea: 'All areas',
    type: 'Property type',
    anyType: 'All',
    rent: 'For rent',
    buy: 'For sale',
    price: 'Price range',
    anyPrice: 'Any price',
    rentLow: 'Under 25,000',
    rentMid: '25,000–45,000',
    rentHigh: 'Over 45,000',
    buyLow: 'Under 8M',
    buyMid: '8–15M',
    buyHigh: 'Over 15M',
    beds: 'Bedrooms',
    anyBeds: 'Any',
    studio: 'Studio',
    bed1: '1 bed',
    bed2: '2 beds',
    bed3: '3 beds +',
    search: 'Search',
    featuredEyebrow: 'Selected',
    featured: ['Featured', 'homes'],
    featuredSub: 'Condominium homes. Prices are sample figures.',
    sample: 'Sample',
    viewAll: 'View all',
    showLess: 'Show less',
    empty: 'No home matches this filter yet.',
    month: '/ month',
    save: 'Save',
    saved: 'Saved',
    badges: { new: 'New', exclusive: 'Exclusive', hot: 'Hot' },
    agentEyebrow: 'The agent',
    agentName: ['Ma Thiri', 'Aung'],
    agentRole: 'Senior Agent',
    agentBio: 'She explains Bangkok condos in Myanmar, and checks the unit, the lease, and TM30 with the owner first.',
    agentMore: 'She works mostly around Sukhumvit and Silom. Send a day on Messenger to book a viewing.',
    viewProfile: 'View profile',
    hideProfile: 'Hide profile',
    stats: [
      { n: '86', l: 'Homes placed' },
      { n: '9', l: 'Years' },
      { n: '120', l: 'Viewings a month' },
      { n: '4', l: 'BTS / MRT lines' },
    ],
    areaEyebrow: 'Neighborhoods',
    areaTitle: ['Along the', 'BTS'],
    areaSub: 'Condos near these stations. The map is a sample drawing.',
    viewAreas: 'View all areas',
    mapTitle: 'Bangkok, drawn',
    mapNote: 'Pins mark the areas. No map service is loaded.',
    quoteEyebrow: 'Clients',
    quoteTitle: ['What clients say'],
    quote: 'They explained the Sukhumvit flat in Myanmar, so I read the lease before I paid.',
    quoteName: 'Ma Hla Hla',
    quoteRole: 'Renter',
    play: 'Sample video',
    videoTitle: ['A condo', 'walkthrough'],
    videoBody: 'Playback is not available. This is a sample still.',
    investEyebrow: 'Buying',
    investTitle: ['Buying in', 'Bangkok'],
    invest: [
      { t: '49% quota', d: 'A foreigner can buy while the foreign quota is still open.' },
      { t: 'FET form', d: 'Ask the bank for the foreign-exchange transfer form.' },
      { t: 'Land Office', d: 'The transfer can be done there, with the agent along.' },
    ],
    investCta: 'Ask about buying',
    faqEyebrow: 'Questions',
    faqTitle: ['Common questions'],
    faqSub: 'A short note for renters and buyers.',
    faqs: [
      { q: 'How much is the deposit?', a: 'Usually two months. It comes back after bills and damage are taken off.' },
      { q: 'What is TM30?', a: 'It tells immigration where a foreigner stays. The owner usually files it. Keep the receipt.' },
      { q: 'What should the lease say?', a: 'The term, the deposit, and who pays for repairs. We read it with you in Myanmar.' },
      { q: 'Can a foreigner buy a condo?', a: 'Yes, if the 49% foreign quota is still open. You need the transfer and the FET form.' },
      { q: 'What is the FET form?', a: 'The bank’s record of a foreign-currency transfer. The Land Office often asks for it.' },
      { q: 'How do I book a viewing?', a: 'Send the day and the condo name on Messenger. The agent replies with a time.' },
    ],
    viewFaqs: 'View all FAQs',
    cta: ['Ready to find a home?'],
    ctaSub: 'Messenger or LINE. Myanmar is fine.',
    messenger: 'Messenger',
    line: 'LINE',
    footBlurb: 'A sample page for finding a Bangkok condo, in Myanmar.',
    cols: {
      properties: 'Properties',
      guide: 'Renting / Buying',
      company: 'Company',
      news: 'Newsletter',
    },
    newsHint: 'Sample only. Nothing is sent.',
    newsPlaceholder: 'Email',
    newsSend: 'Send',
    newsDone: 'Noted. This is a sample.',
    foot: 'Sample page. Not a live offer.',
    desk: 'Agent Desk',
    guideLinks: ['Deposit', 'TM30', 'Contract', '49% quota'],
  },
} as const;

function Phrases({ parts, block = false }: { parts: readonly string[]; block?: boolean }) {
  return parts.map((part, index) => (
    <span className={block ? 'lux-phrase is-block' : 'lux-phrase'} key={`${part}-${index}`}>{part}</span>
  ));
}

function inBand(home: Home, kind: Kind, band: Band) {
  if (band === 'any') return true;
  const price = kind === 'buy' ? home.sale : home.rent;
  if (kind === 'buy') {
    if (band === 'low') return price < 8_000_000;
    if (band === 'mid') return price >= 8_000_000 && price <= 15_000_000;
    return price > 15_000_000;
  }
  if (band === 'low') return price < 25000;
  if (band === 'mid') return price >= 25000 && price <= 45000;
  return price > 45000;
}

export function PublicSite({ fontClass }: { fontClass: string }) {
  const [lang, setLang] = useState<Lang>('my');
  const [menu, setMenu] = useState(false);
  const [area, setArea] = useState<AreaId | 'all'>('all');
  const [kind, setKind] = useState<Kind>('any');
  const [band, setBand] = useState<Band>('any');
  const [beds, setBeds] = useState<Beds>('any');
  const [expanded, setExpanded] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [profile, setProfile] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [allFaq, setAllFaq] = useState(false);
  const [video, setVideo] = useState(false);
  const [noted, setNoted] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const t = copy[lang];

  useEffect(() => {
    if (!menu) return;
    const root = document.documentElement;
    const previousRoot = root.style.overflow;
    const previousBody = document.body.style.overflow;
    root.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = previousRoot;
      document.body.style.overflow = previousBody;
      window.removeEventListener('keydown', onKey);
    };
  }, [menu]);

  const matched = HOMES.filter((home) => {
    if (area !== 'all' && home.area !== area) return false;
    if (beds === '3' && home.beds < 3) return false;
    if (beds !== 'any' && beds !== '3' && home.beds !== Number(beds)) return false;
    return inBand(home, kind, band);
  });
  const shown = expanded ? matched : matched.slice(0, 8);
  const faqs = allFaq ? t.faqs : t.faqs.slice(0, 4);

  const scrollTo = (id: string) => {
    setMenu(false);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  const slide = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };

  const pickArea = (id: AreaId) => {
    setArea(id);
    setExpanded(false);
    scrollTo('listings');
  };

  return (
    <div className={clsx('site', fontClass)} lang={lang}>
      <header className="lux-nav">
        <div className="lux-wrap lux-nav-row">
          <a className="lux-brand" href="#top">
            <svg className="lux-mark" viewBox="0 0 32 32" aria-hidden="true">
              <rect x="1.25" y="1.25" width="29.5" height="29.5" rx="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M8 23 V13 L16 8 L24 13 V23" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M13 23 V16.5 H19 V23" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <span className="lux-word"><Phrases parts={t.logo} /></span>
          </a>
          <nav className="lux-links" aria-label={t.logo.join(' ')}>
            <a href="#listings">{t.homes}</a>
            <a href="#areas">{t.areas}</a>
            <a href="#agent">{t.agent}</a>
            <a href="#faq">{t.faq}</a>
          </nav>
          <div className="lux-nav-end">
            <a className="lux-phone" href="#contact"><Phone className="lux-icon" aria-hidden="true" />{t.phone}</a>
            <a className="lux-fill" href="#contact">{t.contact}</a>
            <div className="lux-lang" role="group" aria-label="Language">
              <button type="button" className={lang === 'my' ? 'is-on' : undefined} aria-pressed={lang === 'my'} onClick={() => setLang('my')}>မြန်မာ</button>
              <button type="button" className={lang === 'en' ? 'is-on' : undefined} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            </div>
            <button type="button" className="lux-burger" aria-expanded={menu} aria-label={menu ? t.close : t.menu} onClick={() => setMenu((value) => !value)}>
              {menu ? <X className="lux-icon" /> : <Menu className="lux-icon" />}
            </button>
          </div>
        </div>
        {menu ? (
            <nav className="lux-sheet" aria-label={t.menu}>
              <div className="lux-sheet-links">
                <a href="#listings" onClick={(event) => { event.preventDefault(); scrollTo('listings'); }}>{t.homes}</a>
                <a href="#areas" onClick={(event) => { event.preventDefault(); scrollTo('areas'); }}>{t.areas}</a>
                <a href="#agent" onClick={(event) => { event.preventDefault(); scrollTo('agent'); }}>{t.agent}</a>
                <a href="#faq" onClick={(event) => { event.preventDefault(); scrollTo('faq'); }}>{t.faq}</a>
              </div>
              <div className="lux-sheet-actions">
                <a className="lux-fill" href="#contact" onClick={(event) => { event.preventDefault(); scrollTo('contact'); }}>{t.contact}</a>
                <a className="lux-phone" href="#contact" onClick={(event) => { event.preventDefault(); scrollTo('contact'); }}><Phone className="lux-icon" aria-hidden="true" />{t.phone}</a>
              </div>
            </nav>
        ) : null}
      </header>
      {menu ? <button type="button" className="lux-backdrop" aria-label={t.close} onClick={() => setMenu(false)} /> : null}

      <main id="top">
        <section className="lux-hero">
          <div className="lux-hero-copy">
            <h1><Phrases parts={t.hero} block /></h1>
            <p>{t.sub}</p>
            <div className="lux-hero-actions">
              <a className="lux-fill" href={MESSENGER} target="_blank" rel="noreferrer">{t.book}</a>
              <a className="lux-line" href="#listings">{t.explore}</a>
            </div>
          </div>
          <div className="lux-hero-photo">
            <Image src={HERO} alt="Bangkok condominium tower" fill priority quality={75} sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
        </section>

        <div className="lux-search-wrap">
          <form
            className="lux-search"
            onSubmit={(event) => {
              event.preventDefault();
              scrollTo('listings');
            }}
          >
            <label className="lux-field">
              <MapPin className="lux-icon" aria-hidden="true" />
              <span className="lux-field-copy"><span>{t.loc}</span>
              <select value={area} onChange={(event) => { setArea(event.target.value as AreaId | 'all'); setExpanded(false); }}>
                <option value="all">{t.anyArea}</option>
                {AREAS.map((item) => <option key={item.id} value={item.id}>{areaLabel(item.id, lang)}</option>)}
              </select></span>
            </label>
            <label className="lux-field">
              <Building2 className="lux-icon" aria-hidden="true" />
              <span className="lux-field-copy"><span>{t.type}</span>
              <select value={kind} onChange={(event) => { setKind(event.target.value as Kind); setBand('any'); }}>
                <option value="any">{t.anyType}</option>
                <option value="rent">{t.rent}</option>
                <option value="buy">{t.buy}</option>
              </select></span>
            </label>
            <label className="lux-field">
              <Banknote className="lux-icon" aria-hidden="true" />
              <span className="lux-field-copy"><span>{t.price}</span>
              <select value={band} onChange={(event) => setBand(event.target.value as Band)}>
                <option value="any">{t.anyPrice}</option>
                <option value="low">{kind === 'buy' ? t.buyLow : t.rentLow}</option>
                <option value="mid">{kind === 'buy' ? t.buyMid : t.rentMid}</option>
                <option value="high">{kind === 'buy' ? t.buyHigh : t.rentHigh}</option>
              </select></span>
            </label>
            <label className="lux-field">
              <BedDouble className="lux-icon" aria-hidden="true" />
              <span className="lux-field-copy"><span>{t.beds}</span>
              <select value={beds} onChange={(event) => setBeds(event.target.value as Beds)}>
                <option value="any">{t.anyBeds}</option>
                <option value="0">{t.studio}</option>
                <option value="1">{t.bed1}</option>
                <option value="2">{t.bed2}</option>
                <option value="3">{t.bed3}</option>
              </select></span>
            </label>
            <button className="lux-fill" type="submit"><Search className="lux-icon" aria-hidden="true" />{t.search}</button>
          </form>
        </div>

        <section className="lux-partners" aria-label={t.partners}>
          <div className="lux-wrap">
            <p>{t.partners}</p>
            <ul>
              {PARTNERS.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </div>
        </section>

        <section id="listings" className="lux-section">
          <div className="lux-wrap">
            <div className="lux-head">
              <div>
                <p className="lux-eyebrow">{t.featuredEyebrow}</p>
                <h2><Phrases parts={t.featured} /></h2>
                <p className="lux-lead">{t.featuredSub}</p>
              </div>
              <div className="lux-head-actions">
                {!expanded ? (
                  <div className="lux-arrows">
                    <button type="button" className="lux-arrow" aria-label={lang === 'my' ? 'အရင်' : 'Previous'} onClick={() => slide(-1)}><ChevronLeft className="lux-icon" /></button>
                    <button type="button" className="lux-arrow" aria-label={lang === 'my' ? 'နောက်' : 'Next'} onClick={() => slide(1)}><ChevronRight className="lux-icon" /></button>
                  </div>
                ) : null}
                {matched.length > 8 ? (
                  <button type="button" className="lux-line" onClick={() => setExpanded((value) => !value)}>
                    {expanded ? t.showLess : t.viewAll}
                  </button>
                ) : null}
              </div>
            </div>
            {shown.length === 0 ? <p className="lux-empty">{t.empty}</p> : null}
            {expanded ? (
              <div className="lux-grid">
                {shown.map((home) => (
                  <HomeCard key={home.id} home={home} lang={lang} kind={kind} saved={saved.includes(home.id)} onSave={() => setSaved((cur) => cur.includes(home.id) ? cur.filter((id) => id !== home.id) : [...cur, home.id])} />
                ))}
              </div>
            ) : (
              <div className="lux-track" ref={track}>
                {shown.map((home) => (
                  <HomeCard key={home.id} home={home} lang={lang} kind={kind} saved={saved.includes(home.id)} onSave={() => setSaved((cur) => cur.includes(home.id) ? cur.filter((id) => id !== home.id) : [...cur, home.id])} />
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="agent" className="lux-section">
          <div className="lux-wrap lux-agent">
            <div className="lux-portrait">
              <Image src={PORTRAIT} alt={lang === 'my' ? 'အေးဂျင့် နမူနာပုံ' : 'Sample agent portrait'} fill quality={75} sizes="280px" />
            </div>
            <div className="lux-agent-copy">
              <p className="lux-eyebrow">{t.agentEyebrow} <span className="lux-sample">{t.sample}</span></p>
              <h2><Phrases parts={t.agentName} /></h2>
              <p className="lux-role">{t.agentRole}</p>
              <p className="lux-lead">{t.agentBio}</p>
              {profile ? <p className="lux-lead">{t.agentMore}</p> : null}
              <button type="button" className="lux-line" onClick={() => setProfile((value) => !value)}>{profile ? t.hideProfile : t.viewProfile}</button>
            </div>
            <dl className="lux-stats">
              {t.stats.map((item) => (
                <div key={item.l}>
                  <dt>{item.l}</dt>
                  <dd>{item.n}</dd>
                  <small>{t.sample}</small>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="areas" className="lux-section">
          <div className="lux-wrap">
            <div className="lux-head">
              <div>
                <p className="lux-eyebrow">{t.areaEyebrow}</p>
                <h2><Phrases parts={t.areaTitle} /></h2>
                <p className="lux-lead">{t.areaSub}</p>
              </div>
              <a className="lux-line" href="#map">{t.viewAreas}</a>
            </div>
            <div className="lux-places">
              {NEIGHBORHOODS.map((item) => (
                <article key={item.id} className="lux-area">
                  <div className="lux-photo">
                    <Image src={item.image} alt={areaLabel(item.id, 'en')} fill quality={75} sizes="(max-width: 720px) 100vw, 25vw" loading="eager" />
                  </div>
                  <div className="lux-area-bar">
                    <h3><span className="lux-phrase">{areaLabel(item.id, lang)}</span></h3>
                    <button type="button" aria-label={areaLabel(item.id, lang)} onClick={() => pickArea(item.id)}><ArrowUpRight className="lux-icon" /></button>
                  </div>
                </article>
              ))}
            <article id="map" className="lux-map">
              <div>
                <p className="lux-eyebrow">{t.sample}</p>
                <h3><span className="lux-phrase">{t.mapTitle}</span></h3>
                <p>{t.mapNote}</p>
                <ul>
                  {NEIGHBORHOODS.map((item) => (
                    <li key={item.id}><button type="button" onClick={() => pickArea(item.id)}>{areaLabel(item.id, lang)}</button></li>
                  ))}
                </ul>
              </div>
              <svg viewBox="0 0 360 280" role="img" aria-label={t.mapTitle}>
                <rect width="360" height="280" rx="18" fill="#F3EEE6" />
                <path d="M70 16 C 96 70, 78 120, 110 168 S 96 240, 128 270" fill="none" stroke="#E4D8C8" strokeWidth="22" strokeLinecap="round" />
                <path d="M70 16 C 96 70, 78 120, 110 168 S 96 240, 128 270" fill="none" stroke="#EFE6DA" strokeWidth="8" strokeLinecap="round" />
                {([
                  [168, 64, 'ari'],
                  [236, 156, 'sukhumvit'],
                  [300, 96, 'thonglor'],
                  [150, 210, 'silom'],
                ] as const).map(([x, y, id]) => (
                  <g key={id} className="lux-pin" onClick={() => pickArea(id)}>
                    <circle cx={x} cy={y} r="7" fill="#B08A4E" />
                    <circle cx={x} cy={y} r="12" fill="none" stroke="#B08A4E" strokeWidth="1" />
                    <text x={x + 16} y={y + 4}>{areaLabel(id, lang)}</text>
                  </g>
                ))}
              </svg>
            </article>
            </div>
          </div>
        </section>

        <section className="lux-section">
          <div className="lux-wrap lux-story">
            <blockquote>
              <p className="lux-eyebrow">{t.quoteEyebrow} <span className="lux-sample">{t.sample}</span></p>
              <h2><Phrases parts={t.quoteTitle} /></h2>
              <p className="lux-quote">{t.quote}</p>
              <footer>
                <span className="lux-avatar" aria-hidden="true">{lang === 'my' ? 'လ' : 'MH'}</span>
                <span>
                  <strong>{t.quoteName}</strong>
                  <em>{t.quoteRole}</em>
                </span>
                <span className="lux-sample">{t.sample}</span>
              </footer>
            </blockquote>
            <button type="button" className="lux-video" onClick={() => setVideo(true)}>
              <Image src={VIDEO} alt="" fill quality={75} sizes="(max-width: 860px) 100vw, 40vw" loading="eager" />
              <span className="lux-play"><Play className="lux-icon" aria-hidden="true" />{t.play}</span>
            </button>
            <aside className="lux-invest">
              <p className="lux-eyebrow">{t.investEyebrow}</p>
              <h2><Phrases parts={t.investTitle} /></h2>
              <ul>
                {t.invest.map((item, index) => {
                  const Icon = [BadgeCheck, FileCheck, Landmark][index];
                  return (
                    <li key={item.t}>
                      <Icon className="lux-icon" aria-hidden="true" />
                      <div>
                        <strong><span className="lux-phrase">{item.t}</span></strong>
                        <p>{item.d}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <a className="lux-fill" href={MESSENGER} target="_blank" rel="noreferrer">{t.investCta}</a>
            </aside>
          </div>
        </section>

        <section id="faq" className="lux-section">
          <div className="lux-wrap">
            <div className="lux-head">
              <div>
                <p className="lux-eyebrow">{t.faqEyebrow}</p>
                <h2><Phrases parts={t.faqTitle} /></h2>
                <p className="lux-lead">{t.faqSub}</p>
              </div>
              <button type="button" className="lux-line" onClick={() => setAllFaq((value) => !value)}>{t.viewFaqs}</button>
            </div>
            <div className="lux-faq">
              {faqs.map((item, index) => (
                <div key={item.q}>
                  <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                    <span>{item.q}</span>
                    <ChevronDown className={clsx('lux-icon', openFaq === index && 'is-open')} aria-hidden="true" />
                  </button>
                  {openFaq === index ? <p>{item.a}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="lux-banner-wrap">
          <div className="lux-wrap lux-banner">
            <div>
              <h2><Phrases parts={t.cta} /></h2>
              <p>{t.ctaSub}</p>
            </div>
            <div className="lux-banner-actions">
              <a className="lux-light" href={MESSENGER} target="_blank" rel="noreferrer"><MessageCircle className="lux-icon" aria-hidden="true" />{t.messenger}</a>
              <a className="lux-ghost" href={LINE} target="_blank" rel="noreferrer">{t.line}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="lux-foot">
        <div className="lux-wrap lux-foot-grid">
          <div>
            <a className="lux-brand" href="#top">
              <svg className="lux-mark" viewBox="0 0 32 32" aria-hidden="true">
                <rect x="1.25" y="1.25" width="29.5" height="29.5" rx="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M8 23 V13 L16 8 L24 13 V23" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <span className="lux-word"><Phrases parts={t.logo} /></span>
            </a>
            <p>{t.footBlurb}</p>
            <div className="lux-social">
              <a href={MESSENGER} target="_blank" rel="noreferrer">{t.messenger}</a>
              <a href={LINE} target="_blank" rel="noreferrer">{t.line}</a>
            </div>
          </div>
          <div>
            <h3>{t.cols.properties}</h3>
            <ul>
              {NEIGHBORHOODS.map((item) => (
                <li key={item.id}><button type="button" onClick={() => pickArea(item.id)}>{areaLabel(item.id, lang)}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t.cols.guide}</h3>
            <ul>
              {t.guideLinks.map((label, index) => (
                <li key={label}><a href="#faq" onClick={() => { setAllFaq(true); setOpenFaq(index); }}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t.cols.company}</h3>
            <ul>
              <li><a href="#agent">{t.agent}</a></li>
              <li><a href="#contact">{t.contact}</a></li>
              <li><a href="#contact">{t.phone}</a></li>
              <li><Link href="/demo/agent-desk">{t.desk}</Link></li>
            </ul>
          </div>
          <div>
            <h3>{t.cols.news}</h3>
            <p>{t.newsHint}</p>
            <form
              className="lux-news"
              onSubmit={(event) => {
                event.preventDefault();
                setNoted(true);
              }}
            >
              <label className="lux-sr" htmlFor="lux-email">{t.newsPlaceholder}</label>
              <input id="lux-email" type="email" required placeholder={t.newsPlaceholder} autoComplete="email" />
              <button className="lux-fill" type="submit">{t.newsSend}</button>
            </form>
            {noted ? <p className="lux-noted">{t.newsDone}</p> : null}
          </div>
        </div>
        <div className="lux-wrap lux-bar">
          <span>{t.foot}</span>
          <span>{t.logo.join(' ')}</span>
        </div>
      </footer>

      {video ? (
        <div className="lux-modal" role="dialog" aria-modal="true" aria-label={t.play}>
          <button type="button" className="lux-modal-back" aria-label={t.close} onClick={() => setVideo(false)} />
          <div className="lux-modal-card">
            <p className="lux-sample">{t.sample}</p>
            <h3><Phrases parts={t.videoTitle} /></h3>
            <p>{t.videoBody}</p>
            <button type="button" className="lux-fill" onClick={() => setVideo(false)}>{t.close}</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function HomeCard({ home, lang, kind, saved, onSave }: { home: Home; lang: Lang; kind: Kind; saved: boolean; onSave: () => void }) {
  const t = copy[lang];
  const price = kind === 'buy' ? bahtCompact(home.sale) : baht(home.rent);
  return (
    <article className="lux-card">
      <div className="lux-photo">
        <Image src={home.image} alt={home.name} fill quality={75} sizes="(max-width: 720px) 100vw, 25vw" loading="eager" />
        <span className="lux-badge">{t.badges[home.badge]}</span>
        <button type="button" className={clsx('lux-heart', saved && 'is-on')} aria-pressed={saved} aria-label={saved ? t.saved : t.save} onClick={onSave}>
          <Heart className="lux-icon" />
        </button>
      </div>
      <div className="lux-card-body">
        <h3>{home.name}</h3>
        <p className="lux-where"><span className="lux-phrase">{areaLabel(home.area, lang)}</span><span className="lux-phrase">{home.station}</span></p>
        <p className="lux-price">{price}{kind === 'buy' ? null : <span>{t.month}</span>}</p>
        <p className="lux-facts">
          <span><BedDouble className="lux-icon" aria-hidden="true" />{home.beds}</span>
          <span><Bath className="lux-icon" aria-hidden="true" />{home.baths}</span>
          <span>{home.sqm} m²</span>
        </p>
      </div>
    </article>
  );
}
