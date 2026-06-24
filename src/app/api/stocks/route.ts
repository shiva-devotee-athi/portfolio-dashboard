import { NextResponse } from "next/server";
import { getPortfolioHoldings } from "@/services/quoteService";
import type { StocksApiResponse } from "@/types/portfolio";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const holdings = await getPortfolioHoldings();
    const degraded = holdings.some((h) => h.source !== "live");

    const body: StocksApiResponse = {
      asOf: Date.now(),
      degraded,
      holdings,
    };

    return NextResponse.json(body, {
      headers: { "Cache-Control": "s-maxage=15, stale-while-revalidate=45" },
    });
  } catch (err) {
    console.error("[/api/stocks] failed:", err);
    return NextResponse.json(
      { error: "Failed to load portfolio data" },
      { status: 502 },
    );
  }
}