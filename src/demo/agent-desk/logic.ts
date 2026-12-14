import {
  areaById,
  areaLabel,
  baht,
  dayKey,
  daysUntil,
  DEMO_DAY,
  formatDay,
  formatThaiDay,
  isStale,
  type AreaId,
  type Intent,
  type Lang,
  type Lead,
  type Listing,
} from './model';

const NEAR: Record<AreaId, AreaId[]> = {
  sukhumvit: ['asok', 'thonglor'],
  thonglor: ['ekkamai', 'sukhumvit'],
  asok: ['sukhumvit', 'rama9'],
  ari: ['latphrao'],
  rama9: ['asok'],
  silom: ['sathorn'],
  sathorn: ['silom'],
  ekkamai: ['thonglor', 'onnut'],
  onnut: ['ekkamai'],
  latphrao: ['ari'],
};

export type ReasonCode =
  | 'sameArea'
  | 'nearby'
  | 'withinBudget'
  | 'closeBudget'
  | 'space'
  | 'fresh'
  | 'station';

export type Match = {
  listing: Listing;
  score: number;
  reasons: ReasonCode[];
};

function bedsNeeded(people: number): number {
  if (people >= 3) return 2;
  if (people >= 2) return 1;
  return 0;
}

export function matchListings(lead: Lead, listings: Listing[]): Match[] {
  return listings
    .filter((listing) => listing.status === 'available')
    .map((listing) => {
      const reasons: ReasonCode[] = [];
      let score = 0;
      const price = lead.intent === 'rent' ? listing.rent : listing.sale;
      if (listing.area === lead.area) {
        score += 40;
        reasons.push('sameArea', 'station');
      } else if (NEAR[lead.area].includes(listing.area)) {
        score += 18;
        reasons.push('nearby', 'station');
      }
      if (price <= lead.budget) {
        score += 32;
        reasons.push('withinBudget');
      } else if (price <= lead.budget * 1.12) {
        score += 14;
        reasons.push('closeBudget');
      }
      if (listing.beds >= bedsNeeded(lead.people)) {
        score += 16;
        reasons.push('space');
      }
      if (!isStale(listing.lastChecked)) {
        score += 8;
        reasons.push('fresh');
      }
      return { listing, score, reasons };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score || priceOf(a.listing, lead.intent) - priceOf(b.listing, lead.intent))
    .slice(0, 3);
}

function priceOf(listing: Listing, intent: Intent): number {
  return intent === 'rent' ? listing.rent : listing.sale;
}

export function reasonText(code: ReasonCode, listing: Listing, lead: Lead, lang: Lang): string {
  const area = areaLabel(lead.area, lang);
  const station = lang === 'my' ? listing.stationMy : listing.stationEn;
  const near = areaLabel(listing.area, lang);
  if (lang === 'my') {
    if (code === 'sameArea') return `${area} ဧရိယာထဲမှာရှိသည်`;
    if (code === 'nearby') return `${area} မှ ${near} သို့ အချိန်တို`;
    if (code === 'withinBudget') return 'ပြောထားသော ဘတ်ဂျက်ထဲဝင်သည်';
    if (code === 'closeBudget') return 'ဘတ်ဂျက်ထက် အနည်းငယ်သာ ပိုသည်';
    if (code === 'space') return `လူ ${lead.people} ယောက်အတွက် လုံလောက်သည်`;
    if (code === 'fresh') return '၇ ရက်အတွင်း ပြန်စစ်ထားသည်';
    return `${station} အနီး`;
  }
  if (code === 'sameArea') return `Same neighbourhood · ${area}`;
  if (code === 'nearby') return `A short ride from ${area} · ${near}`;
  if (code === 'withinBudget') return 'Inside the stated budget';
  if (code === 'closeBudget') return 'Just above budget, still close';
  if (code === 'space') return `Enough room for ${lead.people}`;
  if (code === 'fresh') return 'Re-checked within 7 days';
  return `Near ${station}`;
}

export function manualMessage(lead: Lead): string {
  const area = areaLabel(lead.area, 'my');
  const intent = lead.intent === 'rent' ? 'ငှားရန်' : 'ဝယ်ရန်';
  const money = lead.intent === 'rent' ? `တစ်လ ${baht(lead.budget)}` : baht(lead.budget);
  return [
    `မင်္ဂလာပါ ${lead.nameMy} ရေ`,
    `${area} ဘက် ${intent} အတွက် ဘတ်ဂျက် ${money} ဝန်းကျင်၊ လူ ${lead.people} ယောက်နဲ့ ကိုက်ညီတဲ့ အခန်းတွေ ပြန်ရွေးထားပါတယ်။`,
    `ပြောင်းဝင်မည့်ရက် ${formatDay(lead.moveIn, 'my')} ကိုလည်း မှတ်ထားပါတယ်။`,
    'ကြည့်ချင်တဲ့ နေ့နဲ့ အချိန် ပြောပေးပါနော်။ ကျေးဇူးတင်ပါသည်။',
  ].join('\n');
}

export function ownerMessage(listing: Listing, dateIso: string, time: string): string {
  const area = areaById(listing.area);
  return [
    'สวัสดีค่ะ',
    '',
    `ขอรบกวนสอบถามห้อง ${listing.unit} โครงการ ${listing.nameEn}`,
    `ย่าน${area.th} ใกล้ ${listing.stationEn}`,
    '',
    `สะดวกให้นัดชมวันที่ ${formatThaiDay(dateIso)} เวลา ${time} น. หรือไม่คะ`,
    'รบกวนตอบกลับว่าว่าง หรือไม่ว่าง ด้วยนะคะ',
    'ขอบคุณค่ะ',
  ].join('\n');
}

export function byAgent<T extends { agentId: string }>(rows: T[], assignee: string): T[] {
  if (assignee === 'all') return rows;
  return rows.filter((row) => row.agentId === assignee);
}

export function openLead(lead: Lead): boolean {
  return lead.stage !== 'won' && lead.stage !== 'lost';
}

export function isDue(day: string | null): boolean {
  if (!day) return false;
  return dayKey(day) <= DEMO_DAY;
}

export function contractUrgency(ends: string): 'alert' | 'soon' | 'later' {
  const days = daysUntil(ends);
  if (days < 0) return 'later';
  if (days <= 30) return 'alert';
  if (days <= 60) return 'soon';
  return 'later';
}
