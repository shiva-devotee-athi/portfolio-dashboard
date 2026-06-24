"use client";

import type { SectorSummary } from "@/types/portfolio";
import { SectorGroup } from "./SectorGroup";

const COLUMNS: { label: string; align: "left" | "right"; hint?: string }[] = [
  { label: "#", align: "right" },
  { label: "Stock", align: "left" },
  { label: "Buy price", align: "right" },
  { label: "Qty", align: "right" },
  { label: "Investment", align: "right" },
  { label: "Weight", align: "right" },
  { label: "CMP", align: "right", hint: "Live · Yahoo Finance" },
  { label: "Present value", align: "right" },
  { label: "Gain / Loss", align: "right" },
  { label: "P/E (TTM)", align: "right", hint: "Live · Google Finance" },
  { label: "Earnings", align: "right" },
  { label: "Mkt cap", align: "right" },
];

export function PortfolioTable({ sectors }: { sectors: SectorSummary[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-ink-200 bg-paper shadow-card">
      <table className="w-full border-collapse text-sm">
        <thead className="sticky top-0 z-10 bg-paper">
          <tr className="border-b border-ink-200">
            {COLUMNS.map((col) => (
              <th
                key={col.label}
                className={`px-3 py-3 text-xs font-semibold uppercase tracking-wide text-ink-500 ${
                  col.align === "right" ? "text-right" : "text-left"
                }`}
              >
                <span>{col.label}</span>
                {col.hint && (
                  <span className="block text-[10px] font-normal normal-case text-ink-300">
                    {col.hint}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sectors.map((summary) => (
            <SectorGroup key={summary.sector} summary={summary} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
