export type Sector =
  | "Financial"
  | "Technology"
  | "Consumer"
  | "Power"
  | "Pipe"
  | "Others";

export interface IQuoteSS {
  cmp: number | null;
  peTtm: number | null;
  latestEarnings: number | null;
  marketCap: number | null;
}

export interface IPortfolio {
  no: number;
  particulars: string;
  sector: Sector;
  purchasePrice: number;
  qty: number;
  investment: number;
  portfolioPct: number;
  /** Raw value from the Excel "NSE/BSE" column (ticker or 6-digit BSE code). */
  nseBseCode: string;
  /** Curated NSE ticker for reliable Yahoo Finance resolution; null if unlisted. */
  nseSymbol: string | null;
  snapshot: IQuoteSS;
}

export type DataSource = "live" | "snapshot" | "unavailable";

export interface LiveQuote {
  cmp: number | null;
  peTtm: number | null;
  latestEarnings: number | null;
  marketCap: number | null;
  /** Per-quote provenance so the table can flag stale / fallback values. */
  source: DataSource;
  /** Epoch ms when this quote was produced. */
  asOf: number;
}

export interface StockHolding extends IPortfolio {
  cmp: number | null;
  presentValue: number | null;
  gainLoss: number | null;
  gainLossPct: number | null;
  peTtm: number | null;
  latestEarnings: number | null;
  marketCap: number | null;
  source: DataSource;
  asOf: number;
}

export interface SectorSummary {
  sector: Sector;
  investment: number;
  presentValue: number;
  gainLoss: number;
  gainLossPct: number;
  portfolioPct: number;
  holdings: StockHolding[];
}

export interface StocksApiResponse {
  asOf: number;
  /** True when at least one row fell back to snapshot data. */
  degraded: boolean;
  holdings: StockHolding[];
}
