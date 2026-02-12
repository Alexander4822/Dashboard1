import { getCached, setCached } from './cache';

const idMap: Record<string, string> = { BTC: 'bitcoin', ETH: 'ethereum' };

export async function fetchCryptoPrices(assets: string[], force = false) {
  const ids = assets.map((a) => idMap[a] || a.toLowerCase()).join(',');
  const key = `crypto:${ids}`;
  if (!force) {
    const cached = await getCached<Record<string, { eur: number; change24h: number }>>(key);
    if (cached) return cached;
  }
  const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=eur&include_24hr_change=true`);
  const data = await res.json();
  const out: Record<string, { eur: number; change24h: number }> = {};
  for (const [asset, id] of Object.entries(idMap)) {
    if (data[id]) out[asset] = { eur: data[id].eur, change24h: data[id].eur_24h_change ?? 0 };
  }
  await setCached(key, out, 10);
  return out;
}
