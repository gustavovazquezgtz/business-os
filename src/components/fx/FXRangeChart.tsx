"use client";

import { useState } from "react";
import { MultiLineChart } from "@/components/charts/MultiLineChart";
import { CHART_COLORS } from "@/lib/chartColors";
import { cn } from "@/lib/cn";
import type { FXRange } from "@/services/fx";

const RANGE_LABELS: { key: FXRange; label: string }[] = [
  { key: "90d", label: "90D" },
  { key: "5y", label: "5Y" },
  { key: "10y", label: "10Y" },
  { key: "20y", label: "20Y" },
];

export function FXRangeChart({ seriesByRange }: { seriesByRange: Record<FXRange, { label: string; rate: number }[]> }) {
  const [range, setRange] = useState<FXRange>("5y");

  return (
    <div>
      <div className="flex items-center gap-1.5 mb-4">
        {RANGE_LABELS.map((r) => (
          <button
            key={r.key}
            onClick={() => setRange(r.key)}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
              range === r.key ? "bg-accent-soft text-accent" : "text-text-tertiary hover:text-text-primary"
            )}
          >
            {r.label}
          </button>
        ))}
      </div>
      <MultiLineChart
        data={seriesByRange[range].map((p) => ({ label: p.label, rate: p.rate }))}
        series={[{ key: "rate", color: CHART_COLORS.accentBright, label: "USD/MXN" }]}
        yFormatter={(v) => v.toFixed(1)}
      />
    </div>
  );
}
