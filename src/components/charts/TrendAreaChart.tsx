"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CHART_COLORS } from "@/lib/chartColors";
import { compactNumber } from "@/lib/format";

export interface TrendPoint {
  label: string;
  value: number;
}

export function TrendAreaChart({
  data,
  color = CHART_COLORS.accent,
  unit = "",
  height = 220,
}: {
  data: TrendPoint[];
  color?: string;
  unit?: string;
  height?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`fill-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fill: CHART_COLORS.axis, fontSize: 11 }}
          axisLine={{ stroke: CHART_COLORS.grid }}
          tickLine={false}
          minTickGap={24}
        />
        <YAxis
          tick={{ fill: CHART_COLORS.axis, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${unit}${compactNumber(v)}`}
          width={56}
        />
        <Tooltip
          contentStyle={{
            background: "#10171f",
            border: "1px solid #1e2932",
            borderRadius: 8,
            fontSize: 12,
          }}
          labelStyle={{ color: "#8fa1ac" }}
          formatter={(value) => [`${unit}${Math.round(Number(value)).toLocaleString()}`, ""]}
        />
        <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#fill-${color.replace("#", "")})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
