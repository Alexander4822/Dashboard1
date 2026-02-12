import { syncEpxIndex } from '@/lib/services/epx';

export async function POST() {
  const result = await syncEpxIndex();
  return Response.json(result);
}
