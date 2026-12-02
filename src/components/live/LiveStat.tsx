"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { LiveIndicator } from "@/components/ui/LiveIndicator";
import { formatMXN, formatUSD } from "@/lib/format";
import { getDict } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locale";

export type LiveStatFormat = "mxn" | "usd" | "rate";

const FORMATTERS: Record<LiveStatFormat, (n: number) => string> = {
  mxn: (n) => formatMXN(n, { compact: true }),
  usd: (n) => formatUSD(n, { compact: true }),
  rate: (n) => n.toFixed(2),
};

export function LiveStat({
  label,
  baseValue,
  format,
  jitterPct = 0.004,
  intervalMs = 3500,
  source,
  caption,
  lang = "en",
}: {
  label: string;
  baseValue: number;
  format: LiveStatFormat;
  jitterPct?: number;
  intervalMs?: number;
  source: string;
  caption?: string;
  lang?: Locale;
}) {
  const t = getDict(lang).common;
  const formatFn = FORMATTERS[format];
  const [value, setValue] = useState(baseValue);
  const [flash, setFlash] = useState(false);
  const [secondsAgo, setSecondsAgo] = useState(0);
  const lastUpdateRef = useRef(0);

  useEffect(() => {
    lastUpdateRef.current = Date.now();
  }, []);

  useEffect(() => {
    const tick = setInterval(() => {
      setValue((v) => {
        const delta = v * jitterPct * (Math.random() * 2 - 1);
        return Math.max(0, v + delta);
      });
      setFlash(true);
      lastUpdateRef.current = Date.now();
      setTimeout(() => setFlash(false), 900);
    }, intervalMs + Math.random() * 1500);
    return () => clearInterval(tick);
  }, [intervalMs, jitterPct]);

  useEffect(() => {
    const clock = setInterval(() => {
      setSecondsAgo(Math.round((Date.now() - lastUpdateRef.current) / 1000));
    }, 1000);
    return () => clearInterval(clock);
  }, []);

  return (
    <div className={cn("space-y-1.5 rounded-lg -m-2 p-2 transition-colors", flash && "flash-update")}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-text-tertiary">{label}</span>
        <LiveIndicator />
      </div>
      <div className="font-numeric text-2xl font-semibold text-text-primary tracking-tight">{formatFn(value)}</div>
      <div className="text-xs text-text-tertiary">
        {t.updatedAgo(secondsAgo)} · {source}
        {caption ? ` · ${caption}` : ""}
      </div>
    </div>
  );
}
