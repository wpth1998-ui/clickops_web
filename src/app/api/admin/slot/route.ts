import { jsonNoStore, requireOwner } from '@/lib/admin-guard';
import { setSlotOverride } from '@/lib/consultation-store';
import { parseConsultationSlotId } from '@/lib/consultation-slots';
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
  const slotId = typeof raw.slotId === 'string' ? raw.slotId : '';
  const available = raw.available;
  if (!parseConsultationSlotId(slotId)) {
    return jsonNoStore({ error: 'That time cannot be changed.' }, 400);
  }
  if (available !== null && typeof available !== 'boolean') {
    return jsonNoStore({ error: 'That time cannot be changed.' }, 400);
  }

  try {
    await setSlotOverride(slotId, available);
    return jsonNoStore({ ok: true });
  } catch (err) {
    return storeErrorResponse(err, 'admin');
  }
}
