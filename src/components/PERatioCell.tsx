import { formatRatio } from "@/lib/constant";


export function PERatioCell({ value }: { value: number | null }) {
  if (value == null) {
    return (
      <span className="rounded bg-ink-100 px-1.5 py-0.5 text-xs text-ink-400">
        N/A
      </span>
    );
  }
  return <span className="tabular-nums text-ink-700">{formatRatio(value)}</span>;
}
