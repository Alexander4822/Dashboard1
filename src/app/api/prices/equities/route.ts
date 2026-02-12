import { prisma } from '@/lib/prisma';
import { fetchEquityPrices } from '@/lib/services/equities';

export async function POST() {
  const positions = await prisma.equityPosition.findMany({ where: { isManualValue: false } });
  const tickers = positions.map((p) => p.ticker).filter(Boolean) as string[];
  const prices = await fetchEquityPrices(tickers, true);
  return Response.json(prices);
}
