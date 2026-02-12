import { prisma } from '@/lib/prisma';
import { ensureSeeded } from '@/lib/init';
import { computeAllocations } from './allocation';
import { fetchCryptoPrices } from './services/crypto';
import { fetchEquityPrices, resolveTicker } from './services/equities';

export async function getPortfolio() {
  await ensureSeeded();
  const portfolio = await prisma.portfolio.findFirst({ include: {
    cashAccounts: true, equityPositions: true, cryptoHoldings: true, properties: true, loans: true,
  }});
  if (!portfolio) throw new Error('Portfolio not seeded');

  const eqWithTicker = await Promise.all(portfolio.equityPositions.map(async (p) => ({ ...p, ticker: p.ticker || await resolveTicker(p.name) })));
  const tickers = eqWithTicker.filter((p) => p.ticker && !p.isManualValue).map((p) => p.ticker!) as string[];
  const eqPrices = tickers.length ? await fetchEquityPrices(tickers) : {};

  const equitiesTotal = eqWithTicker.reduce((sum, p) => {
    if (p.isManualValue) return sum + (p.manualValueEur ?? 0);
    if (!p.ticker || !p.shares) return sum;
    const price = eqPrices[p.ticker]?.price ?? 0;
    return sum + p.shares * price;
  }, 0);

  const cryptoPrices = await fetchCryptoPrices(portfolio.cryptoHoldings.map((h) => h.asset));
  const cryptoTotal = portfolio.cryptoHoldings.reduce((s, h) => s + h.amount * (cryptoPrices[h.asset]?.eur ?? 0), 0);

  const cashTotal = portfolio.cashAccounts.reduce((s, c) => s + c.valueEur, 0);
  const loansTotal = portfolio.loans.reduce((s, l) => s + l.balanceEur, 0);
  const realEstateMarket = portfolio.properties.reduce((s, p) => s + p.baselineValueEur, 0);

  const allocations = computeAllocations({ cash: cashTotal, stocks: equitiesTotal, crypto: cryptoTotal, realEstateMarket, liabilities: loansTotal });

  return { portfolio, eqWithTicker, eqPrices, cryptoPrices, allocations };
}
