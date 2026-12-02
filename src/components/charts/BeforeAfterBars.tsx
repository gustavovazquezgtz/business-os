"use client";

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CHART_COLORS } from "@/lib/chartColors";
import { compactNumber } from "@/lib/format";

export function BeforeAfterBars({
  baseline,
  projected,
  label,
  height = 200,
}: {
  baseline: number;
  projected: number;
  label: string;
  height?: number;
}) {
  const data = [
    { name: "Today", value: baseline },
    { name: "Scenario", value: projected },
  ];
  const positive = projected >= baseline;

  return (
    <div>
      <div className="text-xs text-text-tertiary mb-2">{label}</div>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="name" tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} axisLine={{ stroke: CHART_COLORS.grid }} tickLine={false} />
          <YAxis tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => compactNumber(v)} width={48} />
          <Tooltip
            contentStyle={{ background: "#10171f", border: "1px solid #1e2932", borderRadius: 8, fontSize: 12 }}
            formatter={(value) => [Math.round(Number(value)).toLocaleString(), ""]}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={i === 0 ? CHART_COLORS.axis : positive ? CHART_COLORS.positive : CHART_COLORS.negative} fillOpacity={i === 0 ? 0.4 : 0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
