import { formatINR, formatPct } from "@/lib/constant";


export function GainLossBadge({
  amount,
  pct,
  compact = false,
}: {
  amount: number | null;
  pct: number | null;
  compact?: boolean;
}) {
  if (amount == null) {
    return <span className="text-ink-400">—</span>;
  }

  const positive = amount >= 0;
  const tone = positive ? "text-gain" : "text-loss";

  return (
    <span className={`tabular-nums font-medium ${tone}`}>
      {formatINR(amount)}
      {!compact && pct != null && (
        <span className="ml-1 text-xs opacity-80">({formatPct(pct)})</span>
      )}
    </span>
  );
}
