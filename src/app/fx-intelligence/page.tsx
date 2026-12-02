import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { withParams } from "@/lib/urlParams";
import { repository } from "@/data/repository";
import { currentRate, fxExposure, fxScenario, fxSeriesByRange, fxStats, type FXRange } from "@/services/fx";
import { companyKPIs } from "@/services/financial";
import { Card, CardHeader } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { FXRangeChart } from "@/components/fx/FXRangeChart";
import { formatMXN, formatPctPlain } from "@/lib/format";

const RANGES: FXRange[] = ["90d", "5y", "10y", "20y"];

export default async function FxIntelligencePage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const paramCompanyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const companyId = paramCompanyId;
  const company = repository.company(companyId);
  const { rate } = currentRate();
  const exposure = fxExposure(companyId);
  const kpis = companyKPIs(companyId);
  const stats5y = fxStats("5y");
  const upScenario = fxScenario(companyId, rate * 1.1);
  const downScenario = fxScenario(companyId, rate * 0.9);

  const seriesByRange = Object.fromEntries(
    RANGES.map((r) => [
      r,
      fxSeriesByRange(r).map((p) => ({
        label: r === "90d" ? p.date.slice(5) : p.date.slice(0, 7),
        rate: p.rate,
      })),
    ])
  ) as Record<FXRange, { label: string; rate: number }[]>;

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.fxIntelligence.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{t.fxIntelligence.subtitle(company.name)}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card><Stat label={t.fxIntelligence.currentRate} value={rate.toFixed(3)} caption={t.fxIntelligence.mxnPerUsd} /></Card>
        <Card><Stat label={t.fxIntelligence.volatility("5Y")} value={formatPctPlain(stats5y.stdevPct)} caption={t.fxIntelligence.stdDev} /></Card>
        <Card><Stat label={t.fxIntelligence.highLow("5Y")} value={`${stats5y.high.toFixed(1)} / ${stats5y.low.toFixed(1)}`} /></Card>
        <Card><Stat label={t.fxIntelligence.netUsdExposure} value={formatMXN(exposure.netUsdExposureMXN, { compact: true })} /></Card>
      </div>

      <Card>
        <CardHeader title={t.fxIntelligence.historicalTrend} subtitle={t.fxIntelligence.historicalTrendSubtitle} />
        <FXRangeChart seriesByRange={seriesByRange} />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title={t.fxIntelligence.exposureBreakdown} subtitle={t.fxIntelligence.trailing12} />
          <div className="space-y-3 text-sm">
            <Row label={t.fxIntelligence.usdRevenueShare} value={formatPctPlain(exposure.usdRevenueShare)} />
            <Row label={t.fxIntelligence.usdExpenseShare} value={formatPctPlain(exposure.usdExpenseShare)} />
            <Row label={t.fxIntelligence.payrollExposureMxn} value={formatMXN(exposure.payrollExposureMXN, { compact: true })} />
            <Row label={t.fxIntelligence.ttmUsdEquivalentRevenue} value={`$${Math.round(exposure.revenueTtmUSDEquivalent).toLocaleString()}`} />
          </div>
        </Card>
        <Card>
          <CardHeader title={t.fxIntelligence.quickScenarios} subtitle={t.fxIntelligence.quickScenariosSubtitle} />
          <div className="space-y-3">
            <ScenarioRow label={t.fxIntelligence.pesoWeakensTo(upScenario.newRate.toFixed(2))} ebitdaImpact={upScenario.ebitdaImpactMXN} />
            <ScenarioRow label={t.fxIntelligence.pesoStrengthensTo(downScenario.newRate.toFixed(2))} ebitdaImpact={downScenario.ebitdaImpactMXN} />
          </div>
          <p className="text-xs text-text-tertiary mt-4">
            {t.fxIntelligence.customScenarioNote1}{" "}
            <a href={withParams("/scenario-lab", { company: companyId, lang: lang === "es" ? "es" : undefined })} className="text-accent">
              {t.fxIntelligence.customScenarioNote2}
            </a>
            .
          </p>
        </Card>
      </div>

      <Card>
        <CardHeader title={t.fxIntelligence.whatMovesWithFx} subtitle={t.fxIntelligence.correlatedLineItems} />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
          <Row label={t.fxIntelligence.revenueTtm} value={formatMXN(kpis.revenueTtmMXN, { compact: true })} vertical />
          <Row label={t.fxIntelligence.payrollTtm} value={formatMXN(kpis.payrollTtmMXN, { compact: true })} vertical />
          <Row label={t.fxIntelligence.debt} value={formatMXN(kpis.debtMXN, { compact: true })} vertical />
          <Row label={t.fxIntelligence.cloudSpendTtm} value={formatMXN(kpis.cloudSpendTtmMXN, { compact: true })} vertical />
          <Row label={t.fxIntelligence.ebitdaMargin} value={formatPctPlain(kpis.ebitdaMarginTtmPct)} vertical />
        </div>
      </Card>
    </div>
  );
}

function Row({ label, value, vertical }: { label: string; value: string; vertical?: boolean }) {
  if (vertical) {
    return (
      <div>
        <div className="text-xs text-text-tertiary mb-1">{label}</div>
        <div className="font-numeric text-text-primary">{value}</div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-between">
      <span className="text-text-secondary">{label}</span>
      <span className="font-numeric text-text-primary">{value}</span>
    </div>
  );
}

function ScenarioRow({ label, ebitdaImpact }: { label: string; ebitdaImpact: number }) {
  const positive = ebitdaImpact >= 0;
  return (
    <div className="flex items-center justify-between rounded-lg border border-panel-border px-3 py-2.5">
      <span className="text-xs text-text-primary">{label}</span>
      <span className={`font-numeric text-xs font-semibold ${positive ? "text-positive" : "text-negative"}`}>
        EBITDA {formatMXN(ebitdaImpact, { compact: true })}
      </span>
    </div>
  );
}
