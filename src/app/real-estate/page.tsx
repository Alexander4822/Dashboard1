import { requireAuth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { eur } from '@/lib/format';
import { projectedValue } from '@/lib/epx';

export default async function RealEstatePage() {
  requireAuth();
  const props = await prisma.property.findMany();
  const all = await prisma.epxIndex.findMany({ orderBy: { month: 'asc' } });
  const latestMonth = all.at(-1)?.month;
  return <div className="card overflow-x-auto"><h2 className="mb-3 text-lg">Real Estate</h2>{!latestMonth && <p className="mb-2 text-amber-400">Index aktuell nicht erreichbar – letzte Aktualisierung: nicht vorhanden.</p>}<table className="table"><thead><tr><th>Objekt</th><th>Segment</th><th>Baseline</th><th>Baseline Monat</th><th>Index aktuell</th><th>Fortgeschrieben</th><th>Restschuld</th><th>Gebundenes EK</th><th>Kaltmiete</th></tr></thead><tbody>{props.map((p) => {
    const baseline = all.find((x) => x.month === p.baselineMonth && x.segment === p.segment)?.value ?? 0;
    const current = all.filter((x) => x.segment === p.segment).at(-1)?.value ?? baseline;
    const proj = projectedValue(p.baselineValueEur, baseline || current || 1, current || 1);
    return <tr key={p.id} className="border-t border-slate-800"><td>{p.label}</td><td>{p.segment}</td><td>{eur(p.baselineValueEur)}</td><td>{p.baselineMonth}</td><td>{current.toFixed(2)}</td><td>{eur(proj)}</td><td>{eur(p.debtBalanceEur)}</td><td>{eur(proj - p.debtBalanceEur)}</td><td>{eur(p.rentColdEurPerMonth ?? 0)}</td></tr>;
  })}</tbody></table></div>;
}
