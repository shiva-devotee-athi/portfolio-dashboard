import { NextRequest, NextResponse } from "next/server";
import { getPortfolioHoldings } from "@/services/quoteService";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params?: Promise<{ symbol: string }> },
) {
  const resolvedParams = await params;
  const wanted = resolvedParams?.symbol?.trim().toUpperCase();

  if (!wanted) {
    return NextResponse.json({ error: "Missing symbol" }, { status: 400 });
  }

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
