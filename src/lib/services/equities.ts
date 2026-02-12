import { prisma } from '@/lib/prisma';
import { getCached, setCached } from './cache';

const defaults: Record<string, string> = {
  Amazon: 'AMZN', 'Alphabet A': 'GOOGL', Microsoft: 'MSFT', Alibaba: 'BABA', Netflix: 'NFLX', 'QQQ ETF': 'QQQ',
};

export async function resolveTicker(name: string) {
  const mapped = await prisma.tickerMapping.findUnique({ where: { name } });
  if (mapped) return mapped.ticker;
  if (defaults[name]) return defaults[name];
  const cached = await getCached<{ symbol: string }>(`lookup:${name}`);
  if (cached) return cached.symbol;
  try {
    const res = await fetch(`https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(name)}`);
    const data = await res.json();
    const symbol = data?.quotes?.[0]?.symbol;
    if (symbol) {
      await setCached(`lookup:${name}`, { symbol }, 60 * 24);
      return symbol;
    }
  } catch (e) {
    console.error('lookup failed', e);
  }
  return null;
}

export async function fetchEquityPrices(tickers: string[], force = false) {
  const key = `eq:${tickers.sort().join(',')}`;
  if (!force) {
    const c = await getCached<Record<string, { price: number; changePct: number }>>(key);
    if (c) return c;
  }
  const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${encodeURIComponent(tickers.join(','))}`;
  const res = await fetch(url);
  const data = await res.json();
  const out: Record<string, { price: number; changePct: number }> = {};
  for (const r of data.quoteResponse?.result ?? []) {
    out[r.symbol] = { price: r.regularMarketPrice ?? 0, changePct: r.regularMarketChangePercent ?? 0 };
  }
  await setCached(key, out, 10);
  return out;
}
