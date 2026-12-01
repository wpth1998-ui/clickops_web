import { jsonNoStore, requireOwner } from '@/lib/admin-guard';
import { replaceWeeklyWindows } from '@/lib/consultation-store';
import { storeErrorResponse } from '@/lib/store-http';
import { validateWeeklyWindows, type WeeklyWindow } from '@/lib/weekly-windows';

export async function PUT(request: Request) {
  const auth = await requireOwner();
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonNoStore({ error: 'Invalid JSON' }, 400);
  }

  const raw = body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  if (!Array.isArray(raw.windows)) {
    return jsonNoStore({ error: 'Those weekly hours are not valid.' }, 400);
  }

  const windows: WeeklyWindow[] = [];
  for (const item of raw.windows) {
    if (!item || typeof item !== 'object') {
      return jsonNoStore({ error: 'Those weekly hours are not valid.' }, 400);
    }
    const row = item as Record<string, unknown>;
    windows.push({
      weekday: Number(row.weekday),
      startMinute: Number(row.startMinute),
      endMinute: Number(row.endMinute),
    });
  }

  const invalid = validateWeeklyWindows(windows);
  if (invalid) return jsonNoStore({ error: invalid }, 400);

  try {
    await replaceWeeklyWindows(windows);
    return jsonNoStore({ ok: true });
  } catch (err) {
    return storeErrorResponse(err, 'admin');
  }
}
