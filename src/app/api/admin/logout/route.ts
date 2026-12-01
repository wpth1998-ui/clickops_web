import { cookies } from 'next/headers';
import { ADMIN_COOKIE_NAME, adminCookieOptions } from '@/lib/admin-session';
import { jsonNoStore } from '@/lib/admin-guard';

export async function POST() {
  const jar = await cookies();
  jar.set(ADMIN_COOKIE_NAME, '', adminCookieOptions(0));
  return jsonNoStore({ ok: true });
}
