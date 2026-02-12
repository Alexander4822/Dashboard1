import { prisma } from '@/lib/prisma';
import { fetchCryptoPrices } from '@/lib/services/crypto';

export async function POST() {
  const assets = (await prisma.cryptoHolding.findMany()).map((x) => x.asset);
  const prices = await fetchCryptoPrices(assets, true);
  return Response.json(prices);
}
