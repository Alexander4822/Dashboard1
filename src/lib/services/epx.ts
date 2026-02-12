import { prisma } from '@/lib/prisma';
import { parseEpxHtml } from '@/lib/epx';

export async function syncEpxIndex() {
  try {
    const res = await fetch('https://europace.de/epx-hedonic/');
    const html = await res.text();
    const rows = parseEpxHtml(html);
    for (const row of rows) {
      for (const segment of ['apartment', 'existinghome', 'newhome'] as const) {
        const value = row[segment];
        if (!value) continue;
        await prisma.epxIndex.upsert({
          where: { month_segment: { month: row.month, segment } },
          update: { value },
          create: { month: row.month, segment, value },
        });
      }
    }
    return { ok: true, rows: rows.length };
  } catch (e) {
    console.error('EPX sync failed', e);
    return { ok: false, rows: 0 };
  }
}
