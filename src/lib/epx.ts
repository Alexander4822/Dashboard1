export type EpxRow = { month: string; apartment?: number; existinghome?: number; newhome?: number };

const monthMap: Record<string, string> = {
  januar: '01', februar: '02', märz: '03', april: '04', mai: '05', juni: '06',
  juli: '07', august: '08', september: '09', oktober: '10', november: '11', dezember: '12',
};

export function parseEpxHtml(html: string): EpxRow[] {
  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((m) => m[1]);
  const result: EpxRow[] = [];
  for (const row of rows) {
    const cells = [...row.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
    if (cells.length < 4) continue;
    const monthRaw = cells[0].toLowerCase();
    const mm = Object.keys(monthMap).find((k) => monthRaw.includes(k));
    const yearMatch = monthRaw.match(/20\d{2}/);
    if (!mm || !yearMatch) continue;
    const month = `${yearMatch[0]}-${monthMap[mm]}`;
    const nums = cells.slice(1, 4).map((x) => Number(x.replace(',', '.').replace(/[^\d.-]/g, '')));
    if (nums.some((n) => Number.isNaN(n))) continue;
    result.push({ month, apartment: nums[0], existinghome: nums[1], newhome: nums[2] });
  }
  return result;
}

export function projectedValue(baseline: number, indexBaseline: number, indexCurrent: number) {
  if (!indexBaseline || !indexCurrent) return baseline;
  return baseline * (indexCurrent / indexBaseline);
}
