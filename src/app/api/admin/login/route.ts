import { cookies } from 'next/headers';
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_MS,
  adminCookieOptions,
  createAdminSessionToken,
} from '@/lib/admin-session';
import { adminSessionSecret, jsonNoStore } from '@/lib/admin-guard';
import { getSupabaseAdminConfig, signInOwner, StoreError } from '@/lib/supabase-admin';

export async function POST(request: Request) {
  const cfg = getSupabaseAdminConfig();
  const secret = adminSessionSecret();
  if (!cfg || !secret) {
    return jsonNoStore({ error: 'Admin is not configured.' }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonNoStore({ error: 'Invalid JSON' }, 400);
  }

  const raw = body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const password = typeof raw.password === 'string' ? raw.password : '';
  if (!email || email.length > 320 || !password || password.length > 200) {
    return jsonNoStore({ error: 'Invalid email or password.' }, 401);
  }

  try {
    const allowed = await signInOwner(email, password);
    if (!allowed) {
      return jsonNoStore({ error: 'Invalid email or password.' }, 401);
    }
  } catch (err) {
    if (err instanceof StoreError) {
      return jsonNoStore({ error: 'Sign-in is unavailable. Try again shortly.' }, 503);
    }
    return jsonNoStore({ error: 'Sign-in is unavailable. Try again shortly.' }, 503);
  }

  const token = createAdminSessionToken(cfg.ownerId, secret);
  const jar = await cookies();
  jar.set(ADMIN_COOKIE_NAME, token, adminCookieOptions(ADMIN_SESSION_MS / 1000));
  return jsonNoStore({ ok: true });
}
