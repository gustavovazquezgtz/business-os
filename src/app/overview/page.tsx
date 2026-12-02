import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { withParams } from "@/lib/urlParams";
import { repository } from "@/data/repository";
import { companyKPIs, monthlyPL } from "@/services/financial";
import { fxExposure, fxStats } from "@/services/fx";
import { optimizationOpportunities } from "@/services/optimization";
import { companyAlerts } from "@/services/alerts";
import { getAIProvider } from "@/services/ai/provider";
import { OWNER_NAME } from "@/data/generators/companies";
import { Card, CardHeader } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { Badge, priorityTone, severityTone } from "@/components/ui/Badge";
import { TrendAreaChart } from "@/components/charts/TrendAreaChart";
import { formatMXN, formatPct, formatPctPlain } from "@/lib/format";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/locale";

type SP = Promise<{ [k: string]: string | string[] | undefined }>;

export default async function OverviewPage({ searchParams }: { searchParams: SP }) {
  const companyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  return <CompanyOverview companyId={companyId} lang={lang} />;
}

async function CompanyOverview({ companyId, lang }: { companyId: string; lang: Locale }) {
  const t = getDict(lang);
  const company = repository.company(companyId);
  const kpis = companyKPIs(companyId);
  const exposure = fxExposure(companyId);
  const fx90d = fxStats("90d");
  const opportunities = optimizationOpportunities(companyId, lang);
  const alerts = companyAlerts(companyId, lang);
  const criticalAlerts = alerts.filter((a) => a.severity !== "info");
  const pl = monthlyPL(companyId).slice(-24);

  const brief = await getAIProvider().generateExecutiveBrief({
    companyName: company.name,
    ownerName: OWNER_NAME,
    cashMXN: kpis.cashMXN,
    revenueTtmMXN: kpis.revenueTtmMXN,
    ebitdaMarginTtmPct: kpis.ebitdaMarginTtmPct,
    revenueMomPct: kpis.revenueMomPct,
    fxExposureMXN: exposure.netUsdExposureMXN,
    fxChangePct: fx90d.changeYtdPct,
    topOpportunityTitle: opportunities[0]?.title,
    topOpportunityImpactMXN: opportunities[0]?.annualImpactMXN,
    opportunityCount: opportunities.length,
    criticalAlertCount: criticalAlerts.length,
    lang,
  });

  const langParam = lang === "es" ? "es" : undefined;

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
          {t.overview.greeting} {OWNER_NAME}.
        </h1>
        <p className="text-sm text-text-tertiary mt-1">{company.name} · {company.industry} · {company.location}</p>
      </div>

      <Card className="border-accent/30 bg-accent-soft/40">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 h-6 w-6 rounded-md bg-accent/20 flex items-center justify-center shrink-0">
            <div className="h-2 w-2 rounded-full bg-accent" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-accent mb-1">{t.overview.aiExecutiveBrief}</div>
            <p className="text-sm text-text-primary leading-relaxed">{brief}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <Stat label={t.overview.cashPosition} value={formatMXN(kpis.cashMXN, { compact: true })} delta={formatPct(kpis.revenueMomPct)} deltaTone={kpis.revenueMomPct >= 0 ? "positive" : "negative"} caption={t.overview.vsLastMonthRevenue} />
        </Card>
        <Card>
          <Stat label={t.overview.revenueTtm} value={formatMXN(kpis.revenueTtmMXN, { compact: true })} delta={formatPct(kpis.revenueMomPct)} deltaTone={kpis.revenueMomPct >= 0 ? "positive" : "negative"} caption={t.overview.monthOverMonth} />
        </Card>
        <Card>
          <Stat label={t.overview.ebitdaMarginTtm} value={formatPctPlain(kpis.ebitdaMarginTtmPct)} caption={formatMXN(kpis.ebitdaTtmMXN, { compact: true })} />
        </Card>
        <Card>
          <Stat
            label={t.overview.netUsdExposure}
            value={formatMXN(exposure.netUsdExposureMXN, { compact: true })}
            delta={formatPct(fx90d.changeYtdPct)}
            deltaTone={fx90d.changeYtdPct >= 0 ? "positive" : "negative"}
            caption={t.overview.fxMove90d}
          />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader title={t.overview.revenueTrend} subtitle={t.overview.monthlyRevenue24} />
          <TrendAreaChart data={pl.map((r) => ({ label: r.period.slice(2), value: r.revenueMXN }))} color={company.color} />
        </Card>
        <Card>
          <CardHeader
            title={t.overview.topOpportunities}
            right={
              <Link href={withParams("/optimization", { company: companyId, lang: langParam })} className="text-xs text-accent flex items-center gap-1">
                {t.common.viewAll} <ArrowRight size={12} />
              </Link>
            }
          />
          <div className="space-y-3">
            {opportunities.slice(0, 3).map((o) => (
              <div key={o.id} className="flex items-start justify-between gap-2 pb-3 border-b border-panel-border last:border-0 last:pb-0">
                <div>
                  <div className="text-xs font-medium text-text-primary">{o.title}</div>
                  <div className="text-xs text-text-tertiary mt-0.5">{formatMXN(o.annualImpactMXN, { compact: true })}/yr</div>
                </div>
                <Badge tone={priorityTone(o.priority)}>{t.common.priorityWords[o.priority]}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader
          title={t.overview.criticalAlerts}
          subtitle={t.overview.requiringAttention(criticalAlerts.length)}
          right={
            <Link href={withParams("/alerts", { company: companyId, lang: langParam })} className="text-xs text-accent flex items-center gap-1">
              {t.common.viewAll} <ArrowRight size={12} />
            </Link>
          }
        />
        {criticalAlerts.length === 0 ? (
          <p className="text-sm text-text-tertiary">{t.overview.noCriticalAlerts}</p>
        ) : (
          <div className="space-y-2">
            {criticalAlerts.slice(0, 4).map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-3 rounded-lg border border-panel-border px-3 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Badge tone={severityTone(a.severity)}>{t.alerts.types[a.type]}</Badge>
                  <span className="text-xs text-text-primary truncate">{a.title}</span>
                </div>
                <span className="text-[11px] text-text-tertiary shrink-0">{a.ownerName}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
