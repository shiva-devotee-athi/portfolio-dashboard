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
  nseBseCode: string;
  nseSymbol: string | null;
  snapshot: IQuoteSS;
}

export type DataSource = "live" | "snapshot" | "unavailable";

export interface LiveQuote {
  cmp: number | null;
  peTtm: number | null;
  latestEarnings: number | null;
  marketCap: number | null;
  source: DataSource;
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
  degraded: boolean;
  holdings: StockHolding[];
}
