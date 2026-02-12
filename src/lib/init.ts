import { execSync } from 'node:child_process';
import { prisma } from './prisma';

let seeded = false;

export async function ensureSeeded() {
  if (seeded) return;
  const count = await prisma.portfolio.count();
  if (count === 0) {
    try {
      execSync('npm run db:seed', { stdio: 'ignore' });
    } catch (e) {
      console.error('auto seed failed', e);
    }
  }
  seeded = true;
}
