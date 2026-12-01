import { connection } from 'next/server';
import { jsonNoStore, requireOwner } from '@/lib/admin-guard';

export async function GET() {
  await connection();
  const auth = await requireOwner();
  if (!auth.ok) return auth.response;
  return jsonNoStore({ ok: true });
}
