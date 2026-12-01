import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  readAdminSession,
} from '@/lib/admin-session';
import { getSupabaseAdminConfig } from '@/lib/supabase-admin';

export function jsonNoStore(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export function adminSessionSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim() ?? '';
  if (secret.length < 16) return null;
  return secret;
}

export async function requireOwner(): Promise<
  { ok: true; ownerId: string } | { ok: false; response: NextResponse }
> {
  const cfg = getSupabaseAdminConfig();
  const secret = adminSessionSecret();
  if (!cfg || !secret) {
    return {
      ok: false,
      response: jsonNoStore({ error: 'Admin is not configured.' }, 503),
    };
  }

  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  const session = readAdminSession(token, secret);
  if (!session || session.uid !== cfg.ownerId) {
    return {
      ok: false,
      response: jsonNoStore({ error: 'Sign in required.' }, 401),
    };
  }
  return { ok: true, ownerId: cfg.ownerId };
}
