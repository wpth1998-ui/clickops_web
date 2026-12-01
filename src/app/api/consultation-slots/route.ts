import { connection } from 'next/server';
import { jsonNoStore } from '@/lib/admin-guard';
import { listOpenSlotIds } from '@/lib/consultation-store';
import { storeErrorResponse } from '@/lib/store-http';

export async function GET() {
  await connection();
  try {
    const slots = await listOpenSlotIds();
    return jsonNoStore({ timezone: 'Asia/Yangon', slots });
  } catch (err) {
    console.error('[consultation-slots]', err instanceof Error ? err.message : 'error');
    return storeErrorResponse(err, 'public');
  }
}
