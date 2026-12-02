"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import type { DataSourceStatus } from "@/domain/types";
import type { Locale } from "@/lib/i18n/locale";

const STATUS_COLOR: Record<DataSourceStatus["status"], string> = {
  Connected: "bg-positive",
  Delayed: "bg-warning",
  Disconnected: "bg-critical",
};

const STATUS_LABEL: Record<Locale, Record<DataSourceStatus["status"], string>> = {
  en: { Connected: "Connected", Delayed: "Delayed", Disconnected: "Disconnected" },
  es: { Connected: "Conectado", Delayed: "Retrasado", Disconnected: "Desconectado" },
};

const CONFIDENCE_LABEL: Record<Locale, Record<DataSourceStatus["confidence"], string>> = {
  en: { High: "High", Medium: "Medium", Low: "Low" },
  es: { High: "Alta", Medium: "Media", Low: "Baja" },
};

const STRINGS: Record<Locale, { lastSync: string; confidence: string; secAgo: (n: number) => string; minAgo: (n: number) => string; hAgo: (n: number) => string }> = {
  en: {
    lastSync: "Last sync",
    confidence: "Confidence",
    secAgo: (n) => `${n} sec ago`,
    minAgo: (n) => `${n} min ago`,
    hAgo: (n) => `${n}h ago`,
  },
  es: {
    lastSync: "Última sincronización",
    confidence: "Confianza",
    secAgo: (n) => `hace ${n} seg`,
    minAgo: (n) => `hace ${n} min`,
    hAgo: (n) => `hace ${n}h`,
  },
};

function formatDuration(sec: number, s: (typeof STRINGS)["en"]): string {
  if (sec < 60) return s.secAgo(sec);
  if (sec < 3600) return s.minAgo(Math.round(sec / 60));
  return s.hAgo(Math.round(sec / 3600));
}

export function SourceStatusCard({ source, lang = "en" }: { source: DataSourceStatus; lang?: Locale }) {
  const [elapsed, setElapsed] = useState(source.lastSyncSeconds);
  const s = STRINGS[lang];

  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-lg border border-panel-border px-3.5 py-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium text-text-primary">{source.name}</span>
        <span className={cn("h-1.5 w-1.5 rounded-full", STATUS_COLOR[source.status], source.status === "Connected" && "live-dot")} />
      </div>
      <div className="text-[11px] text-text-tertiary">
        {STATUS_LABEL[lang][source.status]} · {s.lastSync}: {formatDuration(elapsed, s)}
      </div>
      <div className="text-[11px] text-text-tertiary">
        {s.confidence}: {CONFIDENCE_LABEL[lang][source.confidence]}
      </div>
    </div>
  );
}
