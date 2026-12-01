import { connection } from 'next/server';
import { jsonNoStore, requireOwner } from '@/lib/admin-guard';
import { loadAvailabilitySnapshot } from '@/lib/consultation-store';
import { storeErrorResponse } from '@/lib/store-http';

export async function GET() {
  await connection();
  const auth = await requireOwner();
  if (!auth.ok) return auth.response;

  try {
    const snapshot = await loadAvailabilitySnapshot();
    return jsonNoStore(snapshot);
  } catch (err) {
    return storeErrorResponse(err, 'admin');
  }
}
