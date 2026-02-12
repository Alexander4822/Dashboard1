# asset-tracker-dashboard

Modernes privates Vermögens-Dashboard mit Next.js + Prisma + SQLite.

## Features
- Geschützte App (Passwort via `APP_PASSWORD`)
- Overview mit KPI Cards + Allocation Charts (Net/Gross)
- Equities/ETF mit Yahoo Finance Preisen (Cache + Ticker-Mapping)
- Crypto mit CoinGecko Preisen (Cache)
- Immobilien mit EPX Hedonic Index Fortschreibung
- JSON Seed (`dashboard_seed.json`) + idempotentes Seeding
- JSON Export API (`/api/portfolio/export`)
- Unit-Tests: EPX Parser, Fortschreibung, Allocation

## Setup
```bash
cp .env.example .env
npm install
npm run db:seed
npm run dev
```

App unter http://localhost:3000, Login mit `APP_PASSWORD`.

## Wichtige Scripts
- `npm run db:seed` → `prisma db push` + Seed aus `dashboard_seed.json`
- `npm run test` → Vitest
- `npm run dev` → Dev Server

## EPX Quelle
EPX Hedonic wird von https://europace.de/epx-hedonic/ geparst (`/api/epx/sync`).
Wenn Parse fehlschlägt, bleiben letzte DB-Werte erhalten.

## Deploy
Standard Next.js Deploy (z. B. Vercel/Node). Für persistente DB eigene SQLite-Datei mounten.
