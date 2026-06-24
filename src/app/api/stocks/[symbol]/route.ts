import { NextResponse } from "next/server";
import { getPortfolioHoldings } from "@/services/quoteService";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: { symbol: string } },
) {
  const wanted = params.symbol.trim().toUpperCase();

  try {
    const holdings = await getPortfolioHoldings();
    const match = holdings.find(
      (h) =>
        h.nseBseCode.toUpperCase() === wanted ||
        h.nseSymbol?.toUpperCase() === wanted,
    );

    if (!match) {
      return NextResponse.json({ error: "Unknown symbol" }, { status: 404 });
    }
    return NextResponse.json(match);
  } catch (err) {
    console.error(`[/api/stocks/${wanted}] failed:`, err);
    return NextResponse.json(
      { error: "Failed to load stock data" },
      { status: 502 },
    );
  }
}
