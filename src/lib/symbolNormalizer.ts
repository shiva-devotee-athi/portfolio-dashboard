import type { IPortfolio } from "@/types/portfolio";


export function toYahooSymbol(seed: IPortfolio): string {
  if (seed.nseSymbol) {
    return `${seed.nseSymbol.toUpperCase()}.NS`;
  }
  return appendExchangeSuffix(seed.nseBseCode);
}

export function appendExchangeSuffix(rawCode: string): string {
  const code = rawCode.trim().toUpperCase();
  const isBseNumeric = /^\d{6}$/.test(code);
  return isBseNumeric ? `${code}.BO` : `${code}.NS`;
}

export function indexSeedsBySymbol(
  seeds: IPortfolio[],
): Map<string, IPortfolio> {
  const index = new Map<string, IPortfolio>();
  for (const seed of seeds) {
    index.set(toYahooSymbol(seed), seed);
  }
  return index;
}
