"use client";

import { useUIStore } from "@/store/ui";
import type { AutomationMode } from "@/domain/types";
import { cn } from "@/lib/cn";
import { getDict } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locale";

export function AutomationPolicyPanel({ lang = "en" }: { lang?: Locale }) {
  const t = getDict(lang).settings;
  const policies = useUIStore((s) => s.automationPolicies);
  const setPolicy = useUIStore((s) => s.setAutomationPolicy);

  const modes: { key: AutomationMode; label: string }[] = [
    { key: "AUTO", label: t.modeAuto },
    { key: "APPROVAL_REQUIRED", label: t.modeApproval },
    { key: "MANUAL_ONLY", label: t.modeManual },
  ];

  return (
    <div className="space-y-3">
      {Object.entries(policies).map(([action, mode]) => (
        <div key={action} className="flex items-center justify-between gap-4 rounded-lg border border-panel-border px-3.5 py-3">
          <span className="text-sm text-text-primary">{t.automationActionLabels[action] ?? action}</span>
          <div className="flex items-center gap-1 rounded-lg bg-bg p-0.5">
            {modes.map((m) => (
              <button
                key={m.key}
                onClick={() => setPolicy(action, m.key)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors",
                  mode === m.key ? "bg-accent-soft text-accent" : "text-text-tertiary hover:text-text-primary"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
