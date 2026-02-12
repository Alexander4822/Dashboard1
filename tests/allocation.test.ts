import { describe, expect, it } from 'vitest';
import { computeAllocations } from '../src/lib/allocation';

describe('allocation', () => {
  it('calculates net and gross', () => {
    const a = computeAllocations({ cash: 100, stocks: 200, crypto: 50, realEstateMarket: 1000, liabilities: 600 });
    expect(a.kpis.netWorth).toBe(750);
    expect(a.kpis.grossAssets).toBe(1350);
  });
});
