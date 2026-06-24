"use client";

import { formatINR, formatPct } from "@/lib/constant";

export function SummaryBar({
  totals,
  asOf,
  degraded,
  isLoading,
}: {
  totals: {
    investment: number;
    presentValue: number;
    gainLoss: number;
    gainLossPct: number;
  } | null;
  asOf: number | null;
  degraded: boolean;
  isLoading: boolean;
}) {
  const positive = (totals?.gainLoss ?? 0) >= 0;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Metric label="Total invested" value={formatINR(totals?.investment ?? null)} />
      <Metric
        label="Present value"
        value={formatINR(totals?.presentValue ?? null)}
      />
      <Metric
        label="Net gain / loss"
        value={formatINR(totals?.gainLoss ?? null)}
        tone={positive ? "gain" : "loss"}
      />
      <Metric
        label="Return"
        value={formatPct(totals?.gainLossPct ?? null)}
        tone={positive ? "gain" : "loss"}
      />

      <div className="col-span-2 flex items-center gap-2 text-xs text-ink-400 sm:col-span-4">
        <span
          className={`h-2 w-2 rounded-full ${
            isLoading ? "animate-pulse bg-amber-400" : "bg-gain"
          }`}
        />
        {asOf ? (
          <span>
            Live · updated {new Date(asOf).toLocaleTimeString("en-IN")}
          </span>
        ) : (
          <span>Connecting to online datass</span>
        )}
        {degraded && (
          <span className="ml-2 rounded bg-amber-50 px-2 py-0.5 text-amber-700">
            Some rows showing last known values
          </span>
        )}
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "gain" | "loss";
}) {
  const toneClass =
    tone === "gain" ? "text-gain" : tone === "loss" ? "text-loss" : "text-ink-900";
  return (
    <div className="rounded-xl border border-ink-200 bg-paper p-4 shadow-card">
      <div className="text-xs uppercase tracking-wide text-ink-400">{label}</div>
      <div className={`mt-1 text-xl font-semibold tabular-nums ${toneClass}`}>
        {value}
      </div>
    </div>
  );
}
