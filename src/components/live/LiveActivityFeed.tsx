"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/locale";

const EVENT_TEMPLATES: Record<Locale, string[]> = {
  en: [
    "USD/MXN rate refreshed",
    "Payment received from customer",
    "Cloud spend updated",
    "AI detected margin opportunity",
    "New invoice synced from accounting",
    "Payroll projection recalculated",
    "Bank balance refreshed",
    "Vendor contract renewal detected",
    "Customer usage data ingested",
    "Cash forecast updated",
  ],
  es: [
    "Tipo de cambio USD/MXN actualizado",
    "Pago recibido de cliente",
    "Gasto en nube actualizado",
    "La IA detectó una oportunidad de margen",
    "Nueva factura sincronizada de contabilidad",
    "Proyección de nómina recalculada",
    "Saldo bancario actualizado",
    "Renovación de contrato de proveedor detectada",
    "Datos de uso de cliente recibidos",
    "Pronóstico de caja actualizado",
  ],
};

interface LogEntry {
  id: number;
  time: string;
  text: string;
}

export function LiveActivityFeed({ seedEvents, lang = "en" }: { seedEvents: string[]; lang?: Locale }) {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [nextId, setNextId] = useState(0);

  useEffect(() => {
    const kick = setTimeout(() => {
      const initial = seedEvents.map((text, i) => ({
        id: i,
        time: new Date(Date.now() - (seedEvents.length - i) * 45_000).toLocaleTimeString("en-US", { hour12: false }),
        text,
      }));
      setEntries(initial);
      setNextId(initial.length);
    }, 0);
    return () => clearTimeout(kick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const pool = EVENT_TEMPLATES[lang];
    const id = setInterval(() => {
      const text = pool[Math.floor(Math.random() * pool.length)];
      setEntries((prev) => {
        const entry = { id: nextId, time: new Date().toLocaleTimeString("en-US", { hour12: false }), text };
        return [entry, ...prev].slice(0, 8);
      });
      setNextId((n) => n + 1);
    }, 5000 + Math.random() * 4000);
    return () => clearInterval(id);
  }, [nextId, lang]);

  return (
    <div className="space-y-2 font-numeric text-xs">
      {entries.map((e, i) => (
        <div key={e.id} className={`flex items-center gap-3 text-text-secondary ${i === 0 ? "fade-in-up" : ""}`}>
          <span className="text-text-tertiary w-16 shrink-0">{e.time}</span>
          <span className="h-1 w-1 rounded-full bg-accent shrink-0" />
          <span>{e.text}</span>
        </div>
      ))}
    </div>
  );
}
