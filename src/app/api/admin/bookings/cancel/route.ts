import { jsonNoStore, requireOwner } from '@/lib/admin-guard';
import { cancelBooking } from '@/lib/consultation-store';
import { storeErrorResponse } from '@/lib/store-http';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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
  const id = typeof raw.id === 'string' ? raw.id : '';
  if (!UUID_RE.test(id)) {
    return jsonNoStore({ error: 'That booking is no longer active.' }, 400);
  }

  try {
    await cancelBooking(id);
    return jsonNoStore({ ok: true });
  } catch (err) {
    return storeErrorResponse(err, 'admin');
  }
}
