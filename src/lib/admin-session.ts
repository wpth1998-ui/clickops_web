import { createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE_NAME = 'clickops_admin';
export const ADMIN_SESSION_MS = 7 * 24 * 60 * 60 * 1000;

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function sign(body: string, secret: string): string {
  return createHmac('sha256', secret).update(body).digest('base64url');
}

export function createAdminSessionToken(
  userId: string,
  secret: string,
  now = Date.now()
): string {
  const body = Buffer.from(
    JSON.stringify({ uid: userId, exp: now + ADMIN_SESSION_MS }),
    'utf8'
  ).toString('base64url');
  return `${body}.${sign(body, secret)}`;
}

export function readAdminSession(
  token: string | undefined,
  secret: string,
  now = Date.now()
): { uid: string } | null {
  if (!token || !secret) return null;
  const dot = token.indexOf('.');
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  const expected = sign(body, secret);
  const actualBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expected);
  if (actualBuf.length !== expectedBuf.length) return null;
  if (!timingSafeEqual(actualBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as {
      uid?: unknown;
      exp?: unknown;
    };
    if (typeof parsed.uid !== 'string' || typeof parsed.exp !== 'number') return null;
    if (!UUID_RE.test(parsed.uid)) return null;
    if (!Number.isFinite(parsed.exp) || parsed.exp <= now) return null;
    return { uid: parsed.uid };
  } catch {
    return null;
  }
}

export function adminCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: maxAgeSeconds,
  };
}
