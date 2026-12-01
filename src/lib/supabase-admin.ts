import { timingSafeEqual } from 'node:crypto';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type SupabaseAdminConfig = {
  url: string;
  serviceRoleKey: string;
  ownerId: string;
};

export function getSupabaseAdminConfig(): SupabaseAdminConfig | null {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/$/, '') ?? '';
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? '';
  const ownerId = process.env.SUPABASE_OWNER_USER_ID?.trim() ?? '';
  if (!url.startsWith('https://') || url.includes('@')) return null;
  if (!serviceRoleKey) return null;
  if (!UUID_RE.test(ownerId)) return null;
  return { url, serviceRoleKey, ownerId };
}

export class StoreError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string
  ) {
    super(message);
    this.name = 'StoreError';
  }
}

type ErrorBody = {
  message?: string;
  code?: string;
};

function headers(key: string, extra?: HeadersInit): Headers {
  const result = new Headers(extra);
  result.set('apikey', key);
  result.set('Authorization', `Bearer ${key}`);
  result.set('Accept', 'application/json');
  return result;
}

export async function supabaseRpc<T>(
  name: string,
  args: Record<string, unknown>
): Promise<T> {
  const cfg = getSupabaseAdminConfig();
  if (!cfg) {
    throw new StoreError('Booking storage is not configured.', 503, 'not_configured');
  }

  let res: Response;
  try {
    res = await fetch(`${cfg.url}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: headers(cfg.serviceRoleKey, { 'Content-Type': 'application/json' }),
      body: JSON.stringify(args),
      cache: 'no-store',
    });
  } catch (err) {
    console.error('[supabase] rpc network error', name, err instanceof Error ? err.name : 'error');
    throw new StoreError('Booking storage is unavailable.', 503, 'unavailable');
  }

  const text = await res.text();
  if (!res.ok) {
    throw mapPostgrestError(res.status, text);
  }
  if (!text) return undefined as T;
  return JSON.parse(text) as T;
}

export async function supabaseGet<T>(path: string): Promise<T> {
  const cfg = getSupabaseAdminConfig();
  if (!cfg) {
    throw new StoreError('Booking storage is not configured.', 503, 'not_configured');
  }

  let res: Response;
  try {
    res = await fetch(`${cfg.url}/rest/v1/${path}`, {
      method: 'GET',
      headers: headers(cfg.serviceRoleKey),
      cache: 'no-store',
    });
  } catch (err) {
    console.error('[supabase] read network error', err instanceof Error ? err.name : 'error');
    throw new StoreError('Booking storage is unavailable.', 503, 'unavailable');
  }

  const text = await res.text();
  if (!res.ok) {
    throw mapPostgrestError(res.status, text);
  }
  if (!text) return [] as T;
  return JSON.parse(text) as T;
}

function mapPostgrestError(status: number, text: string): StoreError {
  let body: ErrorBody = {};
  try {
    body = JSON.parse(text) as ErrorBody;
  } catch {
    body = {};
  }
  const message = typeof body.message === 'string' ? body.message : '';
  const known = [
    'slot_unavailable',
    'slot_booked',
    'invalid_windows',
    'overlapping_windows',
    'invalid_date',
    'invalid_slot',
    'invalid_booking',
    'not_found',
  ];
  if (known.includes(message)) {
    const http = message === 'slot_unavailable' || message === 'slot_booked' ? 409 : 400;
    return new StoreError(message, http, message);
  }
  if (status === 404) {
    return new StoreError('Booking storage is not ready.', 503, 'not_ready');
  }
  console.error('[supabase] request failed', status, body.code ?? '', message.slice(0, 180));
  return new StoreError('Booking storage is unavailable.', 503, 'unavailable');
}

export async function signInOwner(email: string, password: string): Promise<boolean> {
  const cfg = getSupabaseAdminConfig();
  if (!cfg) {
    throw new StoreError('Admin is not configured.', 503, 'not_configured');
  }

  let res: Response;
  try {
    res = await fetch(`${cfg.url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: headers(cfg.serviceRoleKey, { 'Content-Type': 'application/json' }),
      body: JSON.stringify({ email, password }),
      cache: 'no-store',
    });
  } catch (err) {
    console.error('[admin] sign-in network error', err instanceof Error ? err.name : 'error');
    throw new StoreError('Sign-in is unavailable.', 503, 'unavailable');
  }

  if (!res.ok) return false;

  const payload = (await res.json().catch(() => null)) as { user?: { id?: string } } | null;
  const userId = payload?.user?.id ?? '';
  if (!UUID_RE.test(userId) || userId.length !== cfg.ownerId.length) return false;
  const actual = Buffer.from(userId.toLowerCase());
  const expected = Buffer.from(cfg.ownerId.toLowerCase());
  return timingSafeEqual(actual, expected);
}
