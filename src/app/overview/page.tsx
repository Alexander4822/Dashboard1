import { requireAuth } from '@/lib/auth';
import { getPortfolio } from '@/lib/portfolio';
import { eur } from '@/lib/format';
import { AllocationCharts } from '@/components/AllocationCharts';

export default async function OverviewPage() {
  requireAuth();
  const { allocations } = await getPortfolio();
  const k = allocations.kpis;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <div className="card">Assets gesamt: {eur(k.grossAssets)}</div>
        <div className="card">Verbindlichkeiten: {eur(k.liabilities)}</div>
        <div className="card">Nettovermögen: {eur(k.netWorth)}</div>
        <div className="card">Immobilien-Marktwert: {eur(allocations.grossAllocation.find((x) => x.name.includes('Immobilien'))?.value)}</div>
        <div className="card">Immobilien-EK: {eur(k.realEstateEquity)}</div>
        <div className="card">Cash: {eur(allocations.grossAllocation.find((x) => x.name === 'Cash')?.value)}</div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="card"><h3>Net Worth Allocation</h3><AllocationCharts data={allocations.netWorthAllocation} /></div>
        <div className="card"><h3>Gross Assets Allocation</h3><AllocationCharts data={allocations.grossAllocation} /></div>
      </div>
    </div>
  );
}
