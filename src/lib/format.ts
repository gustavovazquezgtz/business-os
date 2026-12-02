export function formatMXN(n: number, opts: { compact?: boolean } = {}): string {
  if (opts.compact) return `MXN ${compactNumber(n)}`;
  return `MXN ${Math.round(n).toLocaleString("en-US")}`;
}

export function formatUSD(n: number, opts: { compact?: boolean } = {}): string {
  if (opts.compact) return `$${compactNumber(n)}`;
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

export function formatCurrency(n: number, currency: "USD" | "MXN", opts: { compact?: boolean } = {}): string {
  return currency === "USD" ? formatUSD(n, opts) : formatMXN(n, opts);
}

export function compactNumber(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (abs >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toFixed(0);
}

export function formatPct(n: number, digits = 1): string {
  return `${n >= 0 ? "+" : ""}${(n * 100).toFixed(digits)}%`;
}

export function formatPctPlain(n: number, digits = 1): string {
  return `${(n * 100).toFixed(digits)}%`;
}

export function formatDate(isoDate: string, lang: "en" | "es" = "en"): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === "es" ? "es-MX" : "en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function timeAgo(iso: string, nowMs: number): string {
  const diffSec = Math.max(0, Math.round((nowMs - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.round(diffSec / 60);
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.round(diffHr / 24);
  return `${diffDay}d ago`;
}
