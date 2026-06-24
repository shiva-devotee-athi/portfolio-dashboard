import type {
  IPortfolio,
  LiveQuote,
  StockHolding,
  SectorSummary,
  Sector,
} from "@/types/portfolio";
import { SECTOR_ORDER } from "@/data/pfData";


export function assembledData(
  seed: IPortfolio,
  quote: LiveQuote,
): StockHolding {
  const cmp = quote.cmp;
  const presentValue = cmp != null ? round(cmp * seed.qty, 2) : null;
  const gainLoss =
    presentValue != null ? round(presentValue - seed.investment, 2) : null;
  const gainLossPct =
    gainLoss != null && seed.investment !== 0
      ? round((gainLoss / seed.investment) * 100, 2)
      : null;

  return {
    ...seed,
    cmp,
    presentValue,
    gainLoss,
    gainLossPct,
    peTtm: quote.peTtm,
    latestEarnings: quote.latestEarnings,
    marketCap: quote.marketCap,
    source: quote.source,
    asOf: quote.asOf,
  };
}

export function summarizeBySector(holdings: StockHolding[]): SectorSummary[] {
  const totalInvestment = holdings.reduce((s, h) => s + h.investment, 0);

  const groups = new Map<Sector, StockHolding[]>();
  for (const h of holdings) {
    const bucket = groups.get(h.sector) ?? [];
    bucket.push(h);
    groups.set(h.sector, bucket);
  }

  const summaries: SectorSummary[] = [];
  for (const sector of SECTOR_ORDER) {
    const rows = groups.get(sector);
    if (!rows || rows.length === 0) continue;

    const investment = sum(rows, (r) => r.investment);
    const presentValue = sum(rows, (r) => r.presentValue ?? r.investment);
    const gainLoss = round(presentValue - investment, 2);

    summaries.push({
      sector,
      investment: round(investment, 2),
      presentValue: round(presentValue, 2),
      gainLoss,
      gainLossPct:
        investment !== 0 ? round((gainLoss / investment) * 100, 2) : 0,
      portfolioPct:
        totalInvestment !== 0
          ? round((investment / totalInvestment) * 100, 2)
          : 0,
      holdings: rows,
    });
  }
  return summaries;
}

export function portfolioTotals(holdings: StockHolding[]) {
  const investment = sum(holdings, (h) => h.investment);
  const presentValue = sum(holdings, (h) => h.presentValue ?? h.investment);
  const gainLoss = round(presentValue - investment, 2);
  return {
    investment: round(investment, 2),
    presentValue: round(presentValue, 2),
    gainLoss,
    gainLossPct:
      investment !== 0 ? round((gainLoss / investment) * 100, 2) : 0,
  };
}

function sum<T>(items: T[], pick: (item: T) => number): number {
  return items.reduce((acc, item) => acc + pick(item), 0);
}

function round(v: number, dp: number): number {
  const f = 10 ** dp;
  return Math.round(v * f) / f;
}
