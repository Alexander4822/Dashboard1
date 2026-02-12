import { requireAuth } from '@/lib/auth';
import { getPortfolio } from '@/lib/portfolio';
import { eur } from '@/lib/format';

export default async function CryptoPage() {
  requireAuth();
  const { portfolio, cryptoPrices } = await getPortfolio();
  return <div className="card"><h2 className="mb-3 text-lg">Crypto</h2><table className="table"><thead><tr><th>Asset</th><th>Menge</th><th>Kurs</th><th>24h</th><th>Wert</th></tr></thead><tbody>{portfolio.cryptoHoldings.map((h) => <tr key={h.id} className="border-t border-slate-800"><td>{h.asset}</td><td>{h.amount}</td><td>{eur(cryptoPrices[h.asset]?.eur)}</td><td>{(cryptoPrices[h.asset]?.change24h ?? 0).toFixed(2)}%</td><td>{eur((cryptoPrices[h.asset]?.eur ?? 0) * h.amount)}</td></tr>)}</tbody></table></div>;
}
