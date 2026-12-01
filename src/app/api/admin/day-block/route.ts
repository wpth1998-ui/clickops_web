import { jsonNoStore, requireOwner } from '@/lib/admin-guard';
import { setDayBlock } from '@/lib/consultation-store';
import { storeErrorResponse } from '@/lib/store-http';

export async function POST(request: Request) {
  const auth = await requireOwner();
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonNoStore({ error: 'Invalid JSON' }, 400);
  }

  const raw = body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  const date = typeof raw.date === 'string' ? raw.date : '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || typeof raw.blocked !== 'boolean') {
    return jsonNoStore({ error: 'That date cannot be changed.' }, 400);
  }

  try {
    await setDayBlock(date, raw.blocked);
    return jsonNoStore({ ok: true });
  } catch (err) {
    return storeErrorResponse(err, 'admin');
  }
}
