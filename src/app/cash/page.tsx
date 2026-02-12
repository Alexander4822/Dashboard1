import { requireAuth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { eur } from '@/lib/format';

export default async function CashPage() {
  requireAuth();
  const cash = await prisma.cashAccount.findMany();
  return <div className="card"><h2 className="mb-3 text-lg">Cash</h2><table className="table"><thead><tr><th>Konto</th><th>Wert</th><th>as_of</th></tr></thead><tbody>{cash.map((c) => <tr key={c.id} className="border-t border-slate-800"><td>{c.label}</td><td>{eur(c.valueEur)}</td><td>{c.asOf.toISOString().slice(0,10)}</td></tr>)}</tbody></table></div>;
}
