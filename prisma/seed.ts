import fs from 'node:fs';
import path from 'node:path';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
  const file = path.join(process.cwd(), 'dashboard_seed.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf-8'));
  const portfolioId = raw.meta.portfolio_id;

  await prisma.portfolio.upsert({
    where: { id: portfolioId },
    update: { baseCurrency: raw.meta.base_currency, snapshotAsOf: new Date(raw.meta.snapshot_as_of) },
    create: { id: portfolioId, baseCurrency: raw.meta.base_currency, snapshotAsOf: new Date(raw.meta.snapshot_as_of) },
  });

  for (const c of raw.assets.cash) {
    await prisma.cashAccount.upsert({
      where: { id: c.account_id },
      update: { label: c.label, valueEur: c.value_eur, asOf: new Date(c.as_of), confidence: c.confidence, portfolioId },
      create: { id: c.account_id, label: c.label, valueEur: c.value_eur, asOf: new Date(c.as_of), confidence: c.confidence, portfolioId },
    });
  }

  for (const p of raw.assets.equities_etfs.positions) {
    const id = p.symbol_or_name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    const isManualValue = p.shares === null || p.symbol_or_name === 'QQQ ETF';
    await prisma.equityPosition.upsert({
      where: { id },
      update: {
        name: p.symbol_or_name,
        shares: p.shares,
        manualValueEur: isManualValue ? p.market_value_eur : null,
        isManualValue,
        note: p.note ?? null,
        asOf: new Date(p.as_of),
        portfolioId,
      },
      create: {
        id,
        name: p.symbol_or_name,
        shares: p.shares,
        manualValueEur: isManualValue ? p.market_value_eur : null,
        isManualValue,
        note: p.note ?? null,
        asOf: new Date(p.as_of),
        portfolioId,
      },
    });
  }

  for (const h of raw.assets.crypto.holdings) {
    const id = h.asset.toLowerCase();
    await prisma.cryptoHolding.upsert({
      where: { id },
      update: { asset: h.asset, amount: h.amount, asOf: new Date(raw.assets.crypto.as_of), portfolioId },
      create: { id, asset: h.asset, amount: h.amount, asOf: new Date(raw.assets.crypto.as_of), portfolioId },
    });
  }

  for (const p of raw.assets.real_estate.properties) {
    const segment = p.property_id === 'rodenkirchen_penthouse' ? 'apartment' : 'existinghome';
    const baselineMonth = (p.as_of || raw.meta.snapshot_as_of).slice(0, 7);
    await prisma.property.upsert({
      where: { id: p.property_id },
      update: {
        label: p.label,
        baselineValueEur: p.market_value_eur,
        baselineMonth,
        segment,
        debtBalanceEur: p.debt_balance_eur,
        rentColdEurPerMonth: p.rent_cold_eur_per_month,
        ownershipSharePct: p.ownership_share_pct,
        asOf: new Date(p.as_of),
        portfolioId,
      },
      create: {
        id: p.property_id,
        label: p.label,
        baselineValueEur: p.market_value_eur,
        baselineMonth,
        segment,
        debtBalanceEur: p.debt_balance_eur,
        rentColdEurPerMonth: p.rent_cold_eur_per_month,
        ownershipSharePct: p.ownership_share_pct,
        asOf: new Date(p.as_of),
        portfolioId,
      },
    });
  }

  for (const l of raw.liabilities.loans) {
    await prisma.loan.upsert({
      where: { id: l.loan_id },
      update: {
        propertyId: l.linked_property_id,
        balanceEur: l.balance_eur,
        interestRatePct: l.interest_rate_pct,
        annuityEurPerMonth: l.annuity_eur_per_month,
        tilgungPct: l.tilgung_pct,
        status: l.status,
        note: l.note,
        asOf: new Date(l.as_of),
        portfolioId,
      },
      create: {
        id: l.loan_id,
        propertyId: l.linked_property_id,
        balanceEur: l.balance_eur,
        interestRatePct: l.interest_rate_pct,
        annuityEurPerMonth: l.annuity_eur_per_month,
        tilgungPct: l.tilgung_pct,
        status: l.status,
        note: l.note,
        asOf: new Date(l.as_of),
        portfolioId,
      },
    });
  }

  console.log('Seed complete');
}

seed().finally(() => prisma.$disconnect());
