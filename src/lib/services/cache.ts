import { prisma } from '@/lib/prisma';

export async function getCached<T>(key: string): Promise<T | null> {
  const row = await prisma.priceCache.findUnique({ where: { key } });
  if (!row || row.expiresAt < new Date()) return null;
  return JSON.parse(row.payload) as T;
}

export async function setCached(key: string, payload: unknown, ttlMinutes = 10) {
  const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);
  await prisma.priceCache.upsert({
    where: { key },
    update: { payload: JSON.stringify(payload), expiresAt },
    create: { key, payload: JSON.stringify(payload), expiresAt },
  });
}
