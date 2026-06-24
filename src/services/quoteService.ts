import type {
  IPortfolio,
  LiveQuote,
  StockHolding,
  DataSource,
} from "@/types/portfolio";
import { PORTFOLIO } from "@/data/pfData";
import { TtlCache } from "@/lib/cache";
import { getQuotes } from "@/lib/yahooFinance";
import { getPEandEarnings } from "@/lib/googleFinanceScraper";
import { toYahooSymbol } from "@/lib/symbolNormalizer";
import { assembledData } from "@/lib/portfolioCalculations";


const QUOTE_TTL_MS = 60_000;
const FUNDAMENTALS_TTL_MS = 15 * 60_000;

const holdingsCache = new TtlCache<StockHolding[]>(QUOTE_TTL_MS);
const fundamentalsCache = new TtlCache<{
  peTtm: number | null;
  eps: number | null;
}>(FUNDAMENTALS_TTL_MS);

const CACHE_KEY = "all-holdings";

export async function getPortfolioHoldings(): Promise<StockHolding[]> {
  return holdingsCache.resolve(CACHE_KEY, buildDatas);
}

async function buildDatas(): Promise<StockHolding[]> {
  const symbols = PORTFOLIO.map(toYahooSymbol);

  const quoteMap = await getQuotes(symbols).catch(() => null);

  const holdings = await Promise.all(
    PORTFOLIO.map((seed) => arrangedOne(seed, quoteMap)),
  );
  return holdings;
}

async function arrangedOne(
  seed: IPortfolio,
  quoteMap: Awaited<ReturnType<typeof getQuotes>> | null,
): Promise<StockHolding> {
  const symbol = toYahooSymbol(seed);
  const yahoo = quoteMap?.get(symbol) ?? null;

  const fundamentals = await loadFundamentalDatas(seed);

  const cmp = yahoo?.cmp ?? null;
  const marketCap = yahoo?.marketCap ?? seed.snapshot.marketCap;
  const peTtm = fundamentals.peTtm ?? seed.snapshot.peTtm;
  const eps = fundamentals.eps ?? seed.snapshot.latestEarnings;

  const source = deriveSource(cmp, fundamentals.peTtm);

  const quote: LiveQuote = {
    cmp: cmp ?? seed.snapshot.cmp,
    peTtm,
    latestEarnings: eps,
    marketCap,
    source,
    asOf: Date.now(),
  };

  return assembledData(seed, quote);
}

async function loadFundamentalDatas(seed: IPortfolio) {
  const key = seed.nseSymbol ?? seed.nseBseCode;
  if (!seed.nseSymbol) {
    return { peTtm: null, eps: null };
  }
  return fundamentalsCache
    .resolve(key, () => getPEandEarnings(seed.nseSymbol as string))
    .catch(() => ({ peTtm: null, eps: null }));
}

function deriveSource(
  liveCmp: number | null,
  livePe: number | null,
): DataSource {
  if (liveCmp != null) return "live";
  if (livePe != null) return "live";
  return "snapshot";
}
