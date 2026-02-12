import { requireAuth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function SettingsPage() {
  requireAuth();
  const [positions, properties, loans] = await Promise.all([
    prisma.equityPosition.findMany(),
    prisma.property.findMany(),
    prisma.loan.findMany(),
  ]);
  return <div className="space-y-4"><div className="card"><h2 className="text-lg">Data / Settings</h2><p className="text-sm text-slate-300">Einfache CRUD per Prisma Studio oder API (MVP). Export unter <a className="underline" href="/api/portfolio/export">/api/portfolio/export</a>.</p></div><div className="card"><p>Equities: {positions.length}</p><p>Properties: {properties.length}</p><p>Loans: {loans.length}</p></div></div>;
}
