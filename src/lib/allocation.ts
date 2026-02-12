export type AllocationInput = {
  cash: number;
  stocks: number;
  crypto: number;
  realEstateMarket: number;
  liabilities: number;
};

export function computeAllocations(i: AllocationInput) {
  const realEstateEquity = i.realEstateMarket - i.liabilities;
  const netWorth = i.cash + i.stocks + i.crypto + realEstateEquity;
  const grossAssets = i.cash + i.stocks + i.crypto + i.realEstateMarket;
  return {
    kpis: { netWorth, grossAssets, liabilities: i.liabilities, realEstateEquity },
    netWorthAllocation: [
      { name: 'Cash', value: i.cash },
      { name: 'Aktien/ETFs', value: i.stocks },
      { name: 'Krypto', value: i.crypto },
      { name: 'Immobilien EK', value: Math.max(realEstateEquity, 0) },
    ],
    grossAllocation: [
      { name: 'Cash', value: i.cash },
      { name: 'Aktien/ETFs', value: i.stocks },
      { name: 'Krypto', value: i.crypto },
      { name: 'Immobilien Marktwert', value: i.realEstateMarket },
    ],
  };
}
