"use client";

import { useState } from "react";
import type { SectorSummary } from "@/types/portfolio";
import { StockRow } from "./StockRow";
import { GainLossBadge } from "./GainLossBadge";
import { formatINR, formatPct } from "@/lib/constant";

export function SectorGroup({ summary }: { summary: SectorSummary }) {
  const [open, setOpen] = useState(true);
  const { sector, investment, presentValue, gainLoss, gainLossPct, holdings } =
    summary;

  return (
    <>
      <tr className="border-b border-ink-200 bg-paper-2">
        <td colSpan={5} className="px-3 py-2.5">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 text-left"
            aria-expanded={open}
          >
            <span
              className={`text-ink-400 transition-transform ${
                open ? "rotate-90" : ""
              }`}
              aria-hidden
            >
              ▸
            </span>
            <span className="text-sm font-semibold uppercase tracking-wide text-ink-700">
              {sector}
            </span>
            <span className="rounded-full bg-ink-100 px-2 py-0.5 text-xs text-ink-500">
              {holdings.length}
            </span>
          </button>
        </td>
        <td className="px-3 py-2.5 text-right text-xs uppercase tracking-wide text-ink-400">
          Sector total
        </td>
        <td className="px-3 py-2.5 text-right tabular-nums text-ink-600">
          {formatINR(investment)}
        </td>
        <td className="px-3 py-2.5 text-right tabular-nums font-medium text-ink-800">
          {formatINR(presentValue)}
        </td>
        <td className="px-3 py-2.5 text-right">
          <GainLossBadge amount={gainLoss} pct={gainLossPct} />
        </td>
        <td colSpan={3} className="px-3 py-2.5 text-right text-xs text-ink-400">
          {formatPct(gainLossPct)} on sector
        </td>
      </tr>

      {open &&
        holdings.map((holding) => (
          <StockRow key={holding.no + holding.particulars} holding={holding} />
        ))}
    </>
  );
}
