import { requireAuth } from '@/lib/auth';
import { getPortfolio } from '@/lib/portfolio';
import { eur } from '@/lib/format';

export default async function EquitiesPage() {
  requireAuth();
  const { eqWithTicker, eqPrices } = await getPortfolio();
  return <div className="card overflow-x-auto"><h2 className="mb-3 text-lg">Equities / ETFs</h2><table className="table"><thead><tr><th>Name</th><th>Ticker</th><th>Stück</th><th>Kurs</th><th>Change</th><th>Wert EUR</th></tr></thead><tbody>{eqWithTicker.map((p) => {
    const price = p.ticker ? eqPrices[p.ticker]?.price ?? 0 : 0;
    const value = p.isManualValue ? p.manualValueEur ?? 0 : (p.shares ?? 0) * price;
    return <tr key={p.id} className="border-t border-slate-800"><td>{p.name}{p.isManualValue ? ' (manual value)' : ''}</td><td>{p.ticker ?? '-'}</td><td>{p.shares ?? '-'}</td><td>{p.isManualValue ? '-' : eur(price)}</td><td>{p.ticker ? `${(eqPrices[p.ticker]?.changePct ?? 0).toFixed(2)}%` : '-'}</td><td>{eur(value)}</td></tr>;
  })}</tbody></table></div>;
}
