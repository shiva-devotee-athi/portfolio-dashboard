const inr = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

const inr2 = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatINR(value: number | null): string {
  if (value == null) return "-";
  return `₹${inr.format(Math.round(value))}`;
}

export function formatPrice(value: number | null): string {
  if (value == null) return "-";
  return `₹${inr2.format(value)}`;
}

export function formatPct(value: number | null): string {
  if (value == null) return "-";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatRatio(value: number | null): string {
  if (value == null) return "-";
  return value.toFixed(2);
}

export function formatMarketCap(croreValue: number | null): string {
  if (croreValue == null) return "-";
  if (croreValue >= 100_000) {
    return `${inr2.format(croreValue / 100_000)}L Cr`;
  }
  return `${inr.format(croreValue)} Cr`;
}
