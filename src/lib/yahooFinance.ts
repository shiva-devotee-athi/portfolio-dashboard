import YahooFinance from "yahoo-finance2";

export interface YahooQuote {
  cmp: number | null;
  marketCap: number | null;
}

const customLogger = {
  info: () => {},
  debug: () => {},
  dir: () => {},
  warn: console.warn,
  error: console.error,
};

const yahooFinance = new YahooFinance({ logger: customLogger });

const MAX_RETRIES = 2;

export async function getQuotes(
  symbols: string[],
): Promise<Map<string, YahooQuote>> {
  const result = new Map<string, YahooQuote>();
  if (symbols.length === 0) return result;

  const quotes = await withCrumbRetry(() => yahooFinance.quote(symbols));
  const list = Array.isArray(quotes) ? quotes : [quotes];

  for (const q of list) {
    if (!q?.symbol) continue;
    result.set(q.symbol, {
      cmp: numberOrNull(q.regularMarketPrice),
      marketCap: q.marketCap != null ? round(q.marketCap / 1e7, 2) : null,
    });
  }
  return result;
}

async function withCrumbRetry<T>(
  fn: () => Promise<T>,
  retries = MAX_RETRIES,
): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (retries <= 0) throw err;
    try {
      await yahooFinance.quote("^NSEI");
    } catch {}
    return withCrumbRetry(fn, retries - 1);
  }
}

function numberOrNull(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function round(v: number, dp: number): number {
  const f = 10 ** dp;
  return Math.round(v * f) / f;
}
