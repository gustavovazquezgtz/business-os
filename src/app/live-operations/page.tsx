import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { companyKPIs, latestMonth } from "@/services/financial";
import { currentRate, fxExposure } from "@/services/fx";
import { Card, CardHeader } from "@/components/ui/Card";
import { LiveIndicator } from "@/components/ui/LiveIndicator";
import { LiveStat } from "@/components/live/LiveStat";
import { SourceStatusCard } from "@/components/live/SourceStatusCard";
import { LiveActivityFeed } from "@/components/live/LiveActivityFeed";

export default async function LiveOperationsPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const paramCompanyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const companyId = paramCompanyId;
  const company = repository.company(companyId);
  const kpis = companyKPIs(companyId);
  const last = latestMonth(companyId);
  const { rate } = currentRate();
  const exposure = fxExposure(companyId);
  const sources = repository.dataSources();

  const seedEvents = [
    t.liveOperations.eventUsdMxnChanged,
    t.liveOperations.eventPaymentReceived,
    t.liveOperations.eventCloudSpendUpdated,
    t.liveOperations.eventAiMarginOpportunity,
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.liveOperations.title}</h1>
          <p className="text-sm text-text-tertiary mt-1">{t.liveOperations.subtitle(company.name)}</p>
        </div>
        <LiveIndicator label={t.liveOperations.liveSimulated} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <LiveStat label={t.liveOperations.usdMxn} baseValue={rate} format="rate" source={t.liveOperations.fxProvider} intervalMs={2500} jitterPct={0.0015} lang={lang} />
        </Card>
        <Card>
          <LiveStat label={t.overview.cashPosition} baseValue={last.cashMXN} format="mxn" source={t.liveOperations.bankApi} intervalMs={4000} lang={lang} />
        </Card>
        <Card>
          <LiveStat label={t.liveOperations.revenueThisMonth} baseValue={last.revenueMXN} format="mxn" source={t.liveOperations.accounting} intervalMs={5000} lang={lang} />
        </Card>
        <Card>
          <LiveStat label={t.liveOperations.payrollExposure} baseValue={kpis.payrollTtmMXN / 12} format="mxn" source={t.liveOperations.payroll} intervalMs={6000} jitterPct={0.001} lang={lang} />
        </Card>
        <Card>
          <LiveStat label={t.liveOperations.cloudSpendMtd} baseValue={last.cloudSpendMXN} format="mxn" source={t.liveOperations.cloudBilling} intervalMs={4500} lang={lang} />
        </Card>
        <Card>
          <LiveStat label={t.liveOperations.outstandingReceivables} baseValue={last.arMXN} format="mxn" source={t.liveOperations.accounting} intervalMs={5500} lang={lang} />
        </Card>
        <Card>
          <LiveStat label={t.liveOperations.outstandingPayables} baseValue={last.apMXN} format="mxn" source={t.liveOperations.accounting} intervalMs={5200} lang={lang} />
        </Card>
        <Card>
          <LiveStat
            label={t.liveOperations.usdExposure}
            baseValue={exposure.revenueTtmUSDEquivalent}
            format="usd"
            source={t.liveOperations.fxProvider}
            intervalMs={3800}
            lang={lang}
          />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader title={t.liveOperations.dataSourceHealth} subtitle={t.liveOperations.everyNumberTraces} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sources.map((s) => (
              <SourceStatusCard key={s.id} source={s} lang={lang} />
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title={t.liveOperations.liveActivity} />
          <LiveActivityFeed seedEvents={seedEvents} lang={lang} />
        </Card>
      </div>
    </div>
  );
}
