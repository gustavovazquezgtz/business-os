import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { charitableGivingOpportunities, currentTaxPosition, donationDeductibilityCapMXN, taxScenarios } from "@/services/tax";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge, riskTone } from "@/components/ui/Badge";
import { formatDate, formatMXN, formatPctPlain } from "@/lib/format";
import { AlertTriangle, Calendar, HandHeart, MapPin } from "lucide-react";

export default async function TaxIntelligencePage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const paramCompanyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const companyId = paramCompanyId;
  const company = repository.company(companyId);
  const position = currentTaxPosition(companyId);
  const scenarios = taxScenarios(companyId, lang);
  const charityEvents = charitableGivingOpportunities(companyId, lang);
  const donationCapMXN = donationDeductibilityCapMXN(companyId);
  const locations = [...repository.locationScores()].sort((a, b) => b.overallScore - a.overallScore);

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.taxIntelligence.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{company.name} · {t.taxIntelligence.subtitle}</p>
      </div>

      <Card className="border-warning/30 bg-warning/5">
        <div className="flex items-start gap-3">
          <AlertTriangle size={16} className="text-warning mt-0.5 shrink-0" />
          <p className="text-xs text-text-secondary leading-relaxed">{t.taxIntelligence.disclaimer}</p>
        </div>
      </Card>

      <Card>
        <CardHeader title={t.taxIntelligence.currentPosition} subtitle={t.taxIntelligence.currentPositionSubtitle} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.taxIntelligence.taxableIncomeEstimate}</div>
            <div className="font-numeric text-lg text-text-primary">{formatMXN(position.taxableIncomeEstimateMXN, { compact: true })}</div>
          </div>
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.taxIntelligence.estimatedAnnualIsr}</div>
            <div className="font-numeric text-lg text-text-primary">{formatMXN(position.estimatedAnnualISRMXN, { compact: true })}</div>
          </div>
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.taxIntelligence.effectiveRate}</div>
            <div className="font-numeric text-lg text-text-primary">{formatPctPlain(position.effectiveRatePct)}</div>
          </div>
          <div>
            <div className="text-xs text-text-tertiary mb-1">{t.taxIntelligence.ivaCollected}</div>
            <div className="font-numeric text-lg text-text-primary">{formatMXN(position.ivaCollectedEstimateMXN, { compact: true })}</div>
          </div>
        </div>
      </Card>

      <div>
        <h2 className="text-sm font-semibold text-text-primary mb-3">{t.taxIntelligence.scenarioAnalysis}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {scenarios.map((s) => (
            <Card key={s.id}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-sm font-semibold text-text-primary">{s.name}</h3>
                <Badge tone={riskTone(s.risk)}>
                  {t.common.riskWords[s.risk]} {t.taxIntelligence.riskLabel}
                </Badge>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">{s.description}</p>
              <div className="grid grid-cols-3 gap-3 text-xs mb-3">
                <div>
                  <div className="text-text-tertiary mb-0.5">{t.taxIntelligence.taxImpact}</div>
                  <div className="font-numeric text-positive">{formatMXN(s.estimatedTaxImpactMXN, { compact: true })}</div>
                </div>
                <div>
                  <div className="text-text-tertiary mb-0.5">{t.taxIntelligence.cashImpact}</div>
                  <div className="font-numeric text-negative">{formatMXN(s.cashImpactMXN, { compact: true })}</div>
                </div>
                <div>
                  <div className="text-text-tertiary mb-0.5">{t.common.confidence}</div>
                  <div className="font-numeric text-text-primary">{s.confidence}%</div>
                </div>
              </div>
              <p className="text-xs text-text-tertiary border-t border-panel-border pt-2.5">{s.operationalImpact}</p>
              <p className="text-[11px] text-warning mt-2">{t.common.requiresReview}</p>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader
          title={t.taxIntelligence.charitableGiving}
          subtitle={t.taxIntelligence.charitableGivingSubtitle(formatMXN(donationCapMXN, { compact: true }), company.name)}
          right={<HandHeart size={16} className="text-accent" />}
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {charityEvents.map((e) => (
            <div key={e.id} className="rounded-lg border border-panel-border p-4">
              <div className="flex items-start justify-between gap-3 mb-1.5">
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">{e.name}</h3>
                  <p className="text-xs text-text-tertiary">{e.organization}</p>
                </div>
                <Badge tone="accent">{t.taxIntelligence.eventTypes[e.eventType]}</Badge>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed my-2.5">{e.description}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-text-tertiary mb-3">
                <span className="flex items-center gap-1">
                  <Calendar size={11} /> {e.date === "Ongoing" ? t.common.ongoing : formatDate(e.date, lang)}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={11} /> {e.location}
                </span>
                <span>{e.cause}</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs pt-2.5 border-t border-panel-border">
                <div>
                  <div className="text-text-tertiary mb-0.5">{t.taxIntelligence.suggestedDonation}</div>
                  <div className="font-numeric text-text-primary">{formatMXN(e.suggestedDonationMXN, { compact: true })}</div>
                </div>
                <div>
                  <div className="text-text-tertiary mb-0.5">{t.taxIntelligence.estimatedTaxSavings}</div>
                  <div className="font-numeric text-positive">{formatMXN(e.estimatedTaxSavingsMXN, { compact: true })}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-warning mt-4">{t.taxIntelligence.donationDisclaimer}</p>
      </Card>

      <Card>
        <CardHeader title={t.taxIntelligence.globalLocationAnalyzer} subtitle={t.taxIntelligence.globalLocationAnalyzerSubtitle} />
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="text-left text-xs text-text-tertiary border-b border-panel-border">
                <th className="pb-2 font-medium">{t.taxIntelligence.colLocation}</th>
                <th className="pb-2 font-medium text-right">{t.taxIntelligence.colTaxEnv}</th>
                <th className="pb-2 font-medium text-right">{t.taxIntelligence.colLaborCost}</th>
                <th className="pb-2 font-medium text-right">{t.taxIntelligence.colTalent}</th>
                <th className="pb-2 font-medium text-right">{t.taxIntelligence.colOpCost}</th>
                <th className="pb-2 font-medium text-right">{t.taxIntelligence.colCurrency}</th>
                <th className="pb-2 font-medium text-right">{t.taxIntelligence.colScore}</th>
              </tr>
            </thead>
            <tbody>
              {locations.map((l) => (
                <tr key={l.location} className="border-b border-panel-border last:border-0">
                  <td className="py-2.5 text-text-primary">{l.location}, {l.country}</td>
                  <td className="py-2.5 text-right font-numeric text-text-secondary">{l.taxEnvironment}</td>
                  <td className="py-2.5 text-right font-numeric text-text-secondary">{l.laborCost}</td>
                  <td className="py-2.5 text-right font-numeric text-text-secondary">{l.talentAvailability}</td>
                  <td className="py-2.5 text-right font-numeric text-text-secondary">{l.operatingCost}</td>
                  <td className="py-2.5 text-right font-numeric text-text-secondary">{l.currencyStability}</td>
                  <td className="py-2.5 text-right font-numeric font-semibold text-accent">{l.overallScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
