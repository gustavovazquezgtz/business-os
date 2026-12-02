import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { companyKPIs } from "@/services/financial";
import { fxExposure } from "@/services/fx";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatMXN, formatPct, formatPctPlain } from "@/lib/format";

export default async function BlueprintPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const paramCompanyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang).blueprint;
  const companyId = paramCompanyId;
  const company = repository.company(companyId);
  const kpis = companyKPIs(companyId);
  const exposure = fxExposure(companyId);
  const customers = [...repository.customers(companyId)].sort((a, b) => b.shareOfRevenue - a.shareOfRevenue);
  const vendors = [...repository.vendors(companyId)].sort((a, b) => b.monthlySpend - a.monthlySpend);
  const employees = repository.employees(companyId).filter((e) => e.status === "Active");
  const branches = [...repository.branches(companyId)].sort((a, b) => b.monthlyRevenueMXN - a.monthlyRevenueMXN);
  const deptCounts = employees.reduce<Record<string, number>>((acc, e) => {
    acc[e.department] = (acc[e.department] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{t.dnaOf(company.name)}</p>
      </div>

      <Card>
        <CardHeader title={t.businessModel} />
        <p className="text-sm text-text-secondary leading-relaxed">{company.description}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-panel-border">
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.industry}</div>
            <div className="text-sm text-text-primary">{company.industry}</div>
          </div>
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.location}</div>
            <div className="text-sm text-text-primary">{company.location}</div>
          </div>
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.founded}</div>
            <div className="text-sm text-text-primary">{company.foundedYear}</div>
          </div>
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.reportingCurrency}</div>
            <div className="text-sm text-text-primary">{company.reportingCurrency}</div>
          </div>
        </div>
      </Card>

      {branches.length > 0 && (
        <Card>
          <CardHeader title={t.branches} subtitle={t.branchesSubtitle} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {branches.map((b) => {
              const positive = b.momChangePct >= 0;
              return (
                <div key={b.id} className="rounded-lg border border-panel-border p-3.5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <div className="text-sm font-medium text-text-primary">{b.name}</div>
                      <div className="text-xs text-text-tertiary">{b.city}</div>
                    </div>
                    <span className={`font-numeric text-xs font-semibold ${positive ? "text-positive" : "text-negative"}`}>
                      {formatPct(b.momChangePct)}
                    </span>
                  </div>
                  <div className="font-numeric text-sm text-text-primary mt-2">{formatMXN(b.monthlyRevenueMXN, { compact: true })}/mo</div>
                  {b.note && <p className="text-[11px] text-text-tertiary mt-2 leading-relaxed">{b.note}</p>}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title={t.revenueStreams} subtitle={t.byCustomer} />
          <div className="space-y-2.5">
            {customers.slice(0, 6).map((c) => (
              <div key={c.id} className="flex items-center justify-between text-sm">
                <span className="text-text-primary">{c.name}</span>
                <span className="font-numeric text-text-secondary">{formatPctPlain(c.shareOfRevenue)}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title={t.costStructure} subtitle={t.trailing12} />
          <div className="space-y-2.5 text-sm">
            <Row label={t.payroll} value={formatMXN(kpis.payrollTtmMXN, { compact: true })} />
            <Row label={t.cloudInfrastructure} value={formatMXN(kpis.cloudSpendTtmMXN, { compact: true })} />
            <Row label={t.revenueTtm} value={formatMXN(kpis.revenueTtmMXN, { compact: true })} />
            <Row label={t.ebitdaTtm} value={formatMXN(kpis.ebitdaTtmMXN, { compact: true })} />
            <Row label={t.ebitdaMargin} value={formatPctPlain(kpis.ebitdaMarginTtmPct)} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title={t.employees} subtitle={t.activeCount(employees.length)} />
          <div className="space-y-2.5">
            {Object.entries(deptCounts).map(([dept, count]) => (
              <div key={dept} className="flex items-center justify-between text-sm">
                <span className="text-text-primary">{dept}</span>
                <span className="font-numeric text-text-secondary">{count}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title={t.keySuppliers} />
          <div className="space-y-2.5">
            {vendors.slice(0, 6).map((v) => (
              <div key={v.id} className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-text-primary">{v.name}</span>
                  <span className="text-text-tertiary text-xs ml-2">{v.category}</span>
                </div>
                <span className="font-numeric text-text-secondary">{v.currency === "USD" ? "$" : "MXN "}{Math.round(v.monthlySpend).toLocaleString()}/mo</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title={t.currenciesJurisdictions} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.usdRevenueShare}</div>
            <div className="text-sm font-numeric text-text-primary">{formatPctPlain(company.usdRevenueShare)}</div>
          </div>
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.usdExpenseShare}</div>
            <div className="text-sm font-numeric text-text-primary">{formatPctPlain(company.usdExpenseShare)}</div>
          </div>
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.netUsdExposure}</div>
            <div className="text-sm font-numeric text-text-primary">{formatMXN(exposure.netUsdExposureMXN, { compact: true })}</div>
          </div>
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.taxJurisdiction}</div>
            <div className="text-sm text-text-primary">{t.taxJurisdictionValue}</div>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title={t.assetsLiabilitiesRisks} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2 text-sm">
            <div className="text-xs text-text-tertiary uppercase tracking-wide mb-1">{t.assets}</div>
            <Row label={t.cash} value={formatMXN(kpis.cashMXN, { compact: true })} />
            <Row label={t.accountsReceivable} value={formatMXN(kpis.arMXN, { compact: true })} />
          </div>
          <div className="space-y-2 text-sm">
            <div className="text-xs text-text-tertiary uppercase tracking-wide mb-1">{t.liabilities}</div>
            <Row label={t.debt} value={formatMXN(kpis.debtMXN, { compact: true })} />
            <Row label={t.accountsPayable} value={formatMXN(kpis.apMXN, { compact: true })} />
          </div>
          <div className="space-y-2">
            <div className="text-xs text-text-tertiary uppercase tracking-wide mb-1">{t.risks}</div>
            <div className="flex flex-wrap gap-1.5">
              <Badge tone="warning">{t.fxExposureBadge}</Badge>
              <Badge tone="warning">{t.customerConcentrationBadge}</Badge>
              <Badge tone="neutral">{t.regulatoryBadge}</Badge>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-text-secondary">{label}</span>
      <span className="font-numeric text-text-primary">{value}</span>
    </div>
  );
}
