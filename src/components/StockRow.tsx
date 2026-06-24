import { memo } from "react";
import type { StockHolding } from "@/types/portfolio";
import { GainLossBadge } from "./GainLossBadge";
import { PERatioCell } from "./PERatioCell";
import {
  formatPrice,
  formatINR,
  formatPct,
  formatRatio,
  formatMarketCap,
} from "@/lib/constant";

function StockRowComponent({ holding }: { holding: StockHolding }) {
  const {
    no,
    particulars,
    nseBseCode,
    purchasePrice,
    qty,
    investment,
    portfolioPct,
    cmp,
    presentValue,
    gainLoss,
    gainLossPct,
    peTtm,
    latestEarnings,
    marketCap,
    source,
  } = holding;

  return (
    <tr className="group border-b border-ink-100 last:border-0 hover:bg-paper-2">
      <td className="px-3 py-2 text-right text-ink-400 tabular-nums">{no}</td>
      <td className="px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="font-medium text-ink-900">{particulars}</span>
          {source === "snapshot" && (
            <span
              title="Live source unavailable — showing last known value"
              className="h-1.5 w-1.5 rounded-full bg-amber-400"
            />
          )}
        </div>
        <span className="text-xs text-ink-400">{nseBseCode}</span>
      </td>
      <td className="px-3 py-2 text-right tabular-nums text-ink-600">
        {formatPrice(purchasePrice)}
      </td>
      <td className="px-3 py-2 text-right tabular-nums text-ink-600">{qty}</td>
      <td className="px-3 py-2 text-right tabular-nums text-ink-700">
        {formatINR(investment)}
      </td>
      <td className="px-3 py-2 text-right tabular-nums text-ink-400">
        {formatPct(portfolioPct).replace("+", "")}
      </td>
      <td className="px-3 py-2 text-right tabular-nums font-medium text-ink-900">
        {formatPrice(cmp)}
      </td>
      <td className="px-3 py-2 text-right tabular-nums text-ink-700">
        {formatINR(presentValue)}
      </td>
      <td className="px-3 py-2 text-right">
        <GainLossBadge amount={gainLoss} pct={gainLossPct} />
      </td>
      <td className="px-3 py-2 text-right">
        <PERatioCell value={peTtm} />
      </td>
      <td className="px-3 py-2 text-right tabular-nums text-ink-700">
        {formatRatio(latestEarnings)}
      </td>
      <td className="px-3 py-2 text-right tabular-nums text-ink-500">
        {formatMarketCap(marketCap)}
      </td>
    </tr>
  );
}

export const StockRow = memo(StockRowComponent, (prev, next) => {
  const a = prev.holding;
  const b = next.holding;
  return (
    a.cmp === b.cmp &&
    a.peTtm === b.peTtm &&
    a.latestEarnings === b.latestEarnings &&
    a.marketCap === b.marketCap &&
    a.source === b.source
  );
});
