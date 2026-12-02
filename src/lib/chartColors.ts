// Recharts renders stroke/fill as raw SVG attributes, which don't reliably
// resolve CSS custom properties — always use literal hex here, never var(--x).
export const CHART_COLORS = {
  accent: "#0f9d8c",
  accentBright: "#3dd9c2",
  positive: "#16a34a",
  negative: "#dc2626",
  warning: "#b45309",
  grid: "#8996a233",
  axis: "#8996a2",
  purple: "#8e7ce0",
  blue: "#5b9be0",
} as const;

export const COMPANY_CHART_COLORS = [
  "#3dd9c2",
  "#f2a65a",
  "#8e7ce0",
  "#e0637c",
  "#5b9be0",
];
