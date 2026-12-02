"use client";

import { useMemo, useState, useTransition } from "react";
import { computeScenario } from "@/app/actions/scenario";
import type { ScenarioInputs, ScenarioResult } from "@/services/simulator";
import { Card, CardHeader } from "@/components/ui/Card";
import { BeforeAfterBars } from "@/components/charts/BeforeAfterBars";
import { formatMXN, formatPct, formatPctPlain } from "@/lib/format";
import { cn } from "@/lib/cn";
import { getDict } from "@/lib/i18n/dictionary";
import type { Dict } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locale";

interface SliderConfig {
  key: keyof ScenarioInputs;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  isAbsolute?: boolean;
}

function buildSliders(baseRate: number, t: Dict["scenarioLab"]): SliderConfig[] {
  return [
    { key: "fxRate", label: t.sliderFxRate, min: Number((baseRate * 0.75).toFixed(2)), max: Number((baseRate * 1.35).toFixed(2)), step: 0.05, format: (v) => v.toFixed(2), isAbsolute: true },
    { key: "revenueDeltaPct", label: t.sliderRevenue, min: -0.3, max: 0.3, step: 0.01, format: (v) => formatPct(v) },
    { key: "customersDeltaPct", label: t.sliderCustomers, min: -0.3, max: 0.3, step: 0.01, format: (v) => formatPct(v) },
    { key: "payrollDeltaPct", label: t.sliderPayroll, min: -0.2, max: 0.3, step: 0.01, format: (v) => formatPct(v) },
    { key: "employeesDelta", label: t.sliderHeadcount, min: -12, max: 18, step: 1, format: (v) => `${v >= 0 ? "+" : ""}${v}`, isAbsolute: true },
    { key: "rentDeltaPct", label: t.sliderRent, min: -0.2, max: 0.3, step: 0.01, format: (v) => formatPct(v) },
    { key: "cloudDeltaPct", label: t.sliderCloud, min: -0.3, max: 0.5, step: 0.01, format: (v) => formatPct(v) },
    { key: "interestRateDeltaPct", label: t.sliderInterest, min: -0.4, max: 0.4, step: 0.01, format: (v) => formatPct(v) },
    { key: "inflationDeltaPct", label: t.sliderInflation, min: 0, max: 0.15, step: 0.005, format: (v) => formatPctPlain(v) },
    { key: "taxRateDeltaPct", label: t.sliderTax, min: -0.1, max: 0.1, step: 0.005, format: (v) => formatPct(v, 1) },
    { key: "debtDeltaMXN", label: t.sliderDebt, min: -400_000, max: 1_000_000, step: 10_000, format: (v) => formatMXN(v, { compact: true }), isAbsolute: true },
    { key: "capexDeltaMXN", label: t.sliderCapex, min: -150_000, max: 400_000, step: 10_000, format: (v) => formatMXN(v, { compact: true }), isAbsolute: true },
  ];
}

interface Preset {
  label: string;
  apply: (defaults: ScenarioInputs, baseRate: number) => Partial<ScenarioInputs>;
}

function buildPresets(t: Dict["scenarioLab"]): Preset[] {
  return [
    { label: t.presetFx, apply: () => ({ fxRate: 21.5 }) },
    { label: t.presetRevenueDrop, apply: () => ({ revenueDeltaPct: -0.1 }) },
    { label: t.presetPayrollUp, apply: () => ({ payrollDeltaPct: 0.08 }) },
    { label: t.presetHire, apply: () => ({ employeesDelta: 8, payrollDeltaPct: 0.02 }) },
    { label: t.presetLoseCustomer, apply: () => ({ revenueDeltaPct: -0.35, customersDeltaPct: -0.15 }) },
    { label: t.presetExpand, apply: () => ({ revenueDeltaPct: 0.08, rentDeltaPct: 0.15, payrollDeltaPct: 0.1 }) },
  ];
}

export function ScenarioLabClient({
  companyId,
  defaults,
  baseRate,
  initialResult,
  lang = "en",
}: {
  companyId: string;
  defaults: ScenarioInputs;
  baseRate: number;
  initialResult: ScenarioResult;
  lang?: Locale;
}) {
  const t = getDict(lang).scenarioLab;
  const [inputs, setInputs] = useState<ScenarioInputs>(defaults);
  const [result, setResult] = useState<ScenarioResult>(initialResult);
  const [isPending, startTransition] = useTransition();
  const sliders = useMemo(() => buildSliders(baseRate, t), [baseRate, t]);
  const presets = useMemo(() => buildPresets(t), [t]);

  function update(next: Partial<ScenarioInputs>) {
    const merged = { ...inputs, ...next };
    setInputs(merged);
    startTransition(async () => {
      const r = await computeScenario(companyId, merged);
      setResult(r);
    });
  }

  function reset() {
    update(defaults);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <Card className="lg:col-span-2">
        <CardHeader title={t.variables} subtitle={t.askWhatIf} />
        <div className="flex flex-wrap gap-1.5 mb-5">
          {presets.map((p) => (
            <button
              key={p.label}
              onClick={() => update(p.apply(defaults, baseRate))}
              className="rounded-md border border-panel-border px-2.5 py-1 text-[11px] text-text-secondary hover:border-accent hover:text-accent transition-colors"
            >
              {p.label}
            </button>
          ))}
          <button onClick={reset} className="rounded-md px-2.5 py-1 text-[11px] text-text-tertiary hover:text-text-primary">
            {getDict(lang).common.reset}
          </button>
        </div>
        <div className="space-y-5 max-h-[560px] overflow-y-auto pr-1">
          {sliders.map((s) => (
            <div key={s.key}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-text-secondary">{s.label}</span>
                <span className="font-numeric text-xs text-text-primary">{s.format(inputs[s.key] as number)}</span>
              </div>
              <input
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={inputs[s.key] as number}
                onChange={(e) => update({ [s.key]: Number(e.target.value) } as Partial<ScenarioInputs>)}
                className="w-full accent-[#0f9d8c]"
              />
            </div>
          ))}
        </div>
      </Card>

      <div className="lg:col-span-3 space-y-4">
        <Card className={cn("transition-opacity", isPending && "opacity-60")}>
          <CardHeader title={t.projectedImpact} subtitle={isPending ? t.recalculating : t.vsBaseline} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ImpactStat label={t.statRevenue} pct={result.deltas.revenuePct} />
            <ImpactStat label={t.statEbitda} pct={result.deltas.ebitdaPct} />
            <ImpactStat label={t.statCash} pct={result.deltas.cashPct} />
            <ImpactStat label={t.statMargin} pct={result.deltas.marginPtsDelta / 100} isPoints pointsValue={result.deltas.marginPtsDelta} />
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <BeforeAfterBars label={t.revenueChartLabel} baseline={result.baseline.revenueMXN} projected={result.projected.revenueMXN} />
          </Card>
          <Card>
            <BeforeAfterBars label={t.ebitdaChartLabel} baseline={result.baseline.ebitdaMXN} projected={result.projected.ebitdaMXN} />
          </Card>
        </div>

        <Card>
          <CardHeader title={t.riskAssessment} />
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0">
              <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#8996a233" strokeWidth="3.5" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  stroke={result.riskScore > 60 ? "#dc2626" : result.riskScore > 35 ? "#b45309" : "#16a34a"}
                  strokeWidth="3.5"
                  strokeDasharray={`${(result.riskScore / 100) * 97.4} 97.4`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-numeric text-sm font-semibold text-text-primary">
                {Math.round(result.riskScore)}
              </div>
            </div>
            <div className="text-sm text-text-secondary">{result.riskScore > 60 ? t.riskHigh : result.riskScore > 35 ? t.riskMedium : t.riskLow}</div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function ImpactStat({ label, pct, isPoints, pointsValue }: { label: string; pct: number; isPoints?: boolean; pointsValue?: number }) {
  const positive = pct >= 0;
  return (
    <div>
      <div className="text-xs text-text-tertiary mb-1">{label}</div>
      <div className={cn("font-numeric text-lg font-semibold", positive ? "text-positive" : "text-negative")}>
        {isPoints ? `${(pointsValue ?? 0) >= 0 ? "+" : ""}${(pointsValue ?? 0).toFixed(1)}pp` : formatPct(pct)}
      </div>
    </div>
  );
}
