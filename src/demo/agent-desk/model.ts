export type Lang = 'en' | 'my';

export type AreaId =
  | 'sukhumvit'
  | 'thonglor'
  | 'asok'
  | 'ari'
  | 'rama9'
  | 'silom'
  | 'sathorn'
  | 'ekkamai'
  | 'onnut'
  | 'latphrao';

export type Intent = 'rent' | 'buy';
export type ListingStatus = 'available' | 'rented' | 'sold';
export type Stage = 'new' | 'qualified' | 'viewing' | 'negotiating' | 'won' | 'lost';
export type FaqTopic = 'deposit' | 'tm30' | 'contract' | 'other';
export type DocKey = 'passport' | 'contract' | 'deposit' | 'tm30' | 'quota' | 'transfer' | 'fet' | 'land';
export type OwnerAnswer = 'pending' | 'available' | 'unavailable';

export const DEMO_DAY = '2026-12-14';
export const DEMO_NOW_ISO = '2026-12-14T10:00:00+07:00';
export const DEMO_NOW_MS = Date.parse(DEMO_NOW_ISO);
const DAY_MS = 86_400_000;

export const AREAS: { id: AreaId; en: string; my: string; th: string }[] = [
  { id: 'sukhumvit', en: 'Sukhumvit', my: 'သုခူမစ်', th: 'สุขุมวิท' },
  { id: 'thonglor', en: 'Thonglor', my: 'သုန်လို', th: 'ทองหล่อ' },
  { id: 'asok', en: 'Asok', my: 'အဆုတ်', th: 'อโศก' },
  { id: 'ari', en: 'Ari', my: 'အာရီ', th: 'อารีย์' },
  { id: 'rama9', en: 'Rama 9', my: 'ရာမ ၉', th: 'พระราม 9' },
  { id: 'silom', en: 'Silom', my: 'သီလုံ', th: 'สีลม' },
  { id: 'sathorn', en: 'Sathorn', my: 'သာထွန်း', th: 'สาทร' },
  { id: 'ekkamai', en: 'Ekkamai', my: 'အက်ကမိုင်', th: 'เอกมัย' },
  { id: 'onnut', en: 'On Nut', my: 'အွန်နတ်', th: 'อ่อนนုช' },
  { id: 'latphrao', en: 'Lat Phrao', my: 'လတ်ဖရောင်', th: 'ลาดพร้าว' },
];

export const STAGES: Stage[] = ['new', 'qualified', 'viewing', 'negotiating', 'won', 'lost'];

export const RENTER_DOCS: DocKey[] = ['passport', 'contract', 'deposit', 'tm30'];
export const BUYER_DOCS: DocKey[] = ['quota', 'transfer', 'fet', 'land'];

export type TeamMember = {
  id: string;
  nameEn: string;
  nameMy: string;
  roleEn: string;
  roleMy: string;
  focusEn: string;
  focusMy: string;
};

export type Listing = {
  id: string;
  nameEn: string;
  nameMy: string;
  unit: string;
  area: AreaId;
  stationEn: string;
  stationMy: string;
  rent: number;
  sale: number;
  beds: number;
  sqm: number;
  status: ListingStatus;
  lastChecked: string;
  agentId: string;
  image: string;
  floor: string;
};

export type Lead = {
  id: string;
  nameEn: string;
  nameMy: string;
  intent: Intent;
  budget: number;
  area: AreaId;
  people: number;
  moveIn: string;
  stage: Stage;
  agentId: string;
  lastInbound: string;
  followUp: string | null;
  phone: string;
  noteEn: string;
  noteMy: string;
};

export type ChatLine = {
  id: string;
  from: 'customer' | 'desk';
  at: string;
  auto?: boolean;
  original: string;
  originalLang: 'my' | 'th' | 'en';
  en: string;
  my: string;
};

export type ThreadNote = {
  intent: Intent;
  budget: number;
  area: AreaId;
  people: number;
  moveIn?: string;
};

export type Thread = {
  id: string;
  channel: 'messenger' | 'line';
  leadId?: string;
  nameEn: string;
  nameMy: string;
  agentId: string;
  lines: ChatLine[];
  note?: ThreadNote;
};

export type Faq = {
  id: string;
  topic: FaqTopic;
  qEn: string;
  qMy: string;
  aEn: string;
  aMy: string;
};

export type Appointment = {
  id: string;
  leadId: string;
  listingId: string;
  agentId: string;
  at: string;
};

export type OwnerCheck = {
  id: string;
  listingId: string;
  agentId: string;
  slotDate: string;
  slotTime: string;
  answer: OwnerAnswer;
  note: string;
  askedAt: string;
};

export type Commission = {
  id: string;
  titleEn: string;
  titleMy: string;
  listingId: string;
  agentId: string;
  coAgentId: string;
  splitAgent: number;
  fee: number;
  status: 'pending' | 'paid';
};

export type Contract = {
  id: string;
  listingId: string;
  partyEn: string;
  partyMy: string;
  agentId: string;
  kind: Intent;
  ends: string;
};

export type WeekAgent = {
  id: string;
  inquiries: number;
  qualified: number;
  viewings: number;
  negotiating: number;
  deals: number;
};

export type WeekArea = { area: AreaId; n: number };

export type WeekReport = {
  start: string;
  end: string;
  inquiries: number;
  qualified: number;
  viewings: number;
  negotiating: number;
  deals: number;
  byAgent: WeekAgent[];
  byArea: WeekArea[];
};

export type DeskState = {
  lang: Lang;
  assignee: string;
  matchLeadId: string | null;
  faqs: Faq[];
  listings: Listing[];
  leads: Lead[];
  appointments: Appointment[];
  ownerChecks: OwnerCheck[];
  docs: Record<string, Partial<Record<DocKey, boolean>>>;
  commissions: Commission[];
};

export function dayKey(iso: string): string {
  return iso.slice(0, 10);
}

export function daysUntil(day: string): number {
  const [y, m, d] = dayKey(day).split('-').map(Number);
  const [Y, M, D] = DEMO_DAY.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(Y, M - 1, D)) / DAY_MS);
}

export function daysSince(day: string): number {
  return -daysUntil(day);
}

export function isStale(lastChecked: string): boolean {
  return daysSince(lastChecked) >= 7;
}

export function windowOpen(lastInbound: string): boolean {
  return DEMO_NOW_MS - Date.parse(lastInbound) < DAY_MS;
}

export function windowHoursLeft(lastInbound: string): number {
  const left = DAY_MS - (DEMO_NOW_MS - Date.parse(lastInbound));
  return Math.max(0, Math.floor(left / 3_600_000));
}

export function clock(iso: string): string {
  return iso.match(/T(\d{2}:\d{2})/)?.[1] ?? '';
}

export function mondayIndex(day: string): number {
  const [y, m, d] = dayKey(day).split('-').map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  my: ['ဇန်နဝါရီ', 'ဖေဖော်ဝါရီ', 'မတ်', 'ဧပြီ', 'မေ', 'ဇွန်', 'ဇူလိုင်', 'ဩဂုတ်', 'စက်တင်ဘာ', 'အောက်တိုဘာ', 'နိုဝင်ဘာ', 'ဒီဇင်ဘာ'],
  th: ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'],
};

export const WEEKDAYS = {
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  my: ['တနင်္လာ', 'အင်္ဂါ', 'ဗုဒ္ဓဟူး', 'ကြာသပတေး', 'သောကြာ', 'စနေ', 'တနင်္ဂနွေ'],
  shortEn: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
};

export function formatDay(iso: string, lang: Lang): string {
  const [y, m, d] = dayKey(iso).split('-').map(Number);
  if (lang === 'my') return `${d} ${MONTHS.my[m - 1]} ${y}`;
  return `${d} ${MONTHS.en[m - 1]} ${y}`;
}

export function formatThaiDay(iso: string): string {
  const [y, m, d] = dayKey(iso).split('-').map(Number);
  return `${d} ${MONTHS.th[m - 1]} ${y + 543}`;
}

export function formatWeekday(iso: string, lang: Lang): string {
  const name = WEEKDAYS[lang][mondayIndex(iso)];
  return lang === 'my' ? `${name}နေ့` : name;
}

export function baht(amount: number): string {
  return `฿${amount.toLocaleString('en-US')}`;
}

export function bahtCompact(amount: number): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const text = Number.isInteger(millions) ? String(millions) : millions.toFixed(1);
    return `฿${text}M`;
  }
  return baht(amount);
}

export function areaById(id: AreaId) {
  return AREAS.find((area) => area.id === id) ?? AREAS[0];
}

export function areaLabel(id: AreaId, lang: Lang): string {
  const area = areaById(id);
  return lang === 'my' ? area.my : area.en;
}

export function personName(person: { nameEn: string; nameMy: string }, lang: Lang): string {
  return lang === 'my' ? person.nameMy : person.nameEn;
}

export function bedroomLabel(beds: number, lang: Lang): string {
  if (lang === 'my') return beds === 0 ? 'စတူဒီယို' : `အိပ်ခန်း ${beds}`;
  if (beds === 0) return 'Studio';
  if (beds === 1) return '1 bedroom';
  return `${beds} bedrooms`;
}

export function intentWord(intent: Intent, lang: Lang): string {
  if (lang === 'my') return intent === 'rent' ? 'ငှားရန်' : 'ဝယ်ရန်';
  return intent === 'rent' ? 'Rent' : 'Buy';
}

export function priceLabel(amount: number, intent: Intent, lang: Lang): string {
  if (intent === 'rent') {
    return lang === 'my' ? `${baht(amount)} / လ` : `${baht(amount)} / month`;
  }
  return baht(amount);
}

export function monthGrid(year: number, month: number): (string | null)[] {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const pad = (first.getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (string | null)[] = Array.from({ length: pad }, () => null);
  for (let day = 1; day <= count; day += 1) {
    cells.push(`${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`);
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function photo(id: string): string {
  return `https://images.unsplash.com/${id}`;
}
