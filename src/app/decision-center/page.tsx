import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { topDecisions } from "@/services/decisions";
import { Card } from "@/components/ui/Card";
import { Badge, riskTone } from "@/components/ui/Badge";

export default async function DecisionCenterPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const paramCompanyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const companyId = paramCompanyId;
  const company = repository.company(companyId);
  const decisions = topDecisions(companyId, lang);

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.decisionCenter.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{t.decisionCenter.subtitle(company.name)}</p>
      </div>

      <div className="space-y-4">
        {decisions.map((d) => (
          <Card key={d.id}>
            <div className="flex items-start gap-4">
              <div className="h-8 w-8 rounded-full bg-accent-soft text-accent flex items-center justify-center font-numeric text-sm font-semibold shrink-0">
                {d.rank}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-sm font-semibold text-text-primary">{d.title}</h3>
                  <span className="font-numeric text-sm font-semibold text-accent shrink-0">{d.impactLabel}</span>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed mb-3">{d.why}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-3">
                  <div>
                    <div className="text-text-tertiary uppercase tracking-wide mb-1">{t.decisionCenter.evidence}</div>
                    <ul className="space-y-0.5 text-text-secondary">
                      {d.evidence.map((e, i) => (
                        <li key={i}>· {e}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-text-tertiary uppercase tracking-wide mb-1">{t.decisionCenter.impact}</div>
                    <p className="text-text-secondary">{d.impact}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-panel-border">
                  <div className="flex items-center gap-2">
                    <Badge tone={riskTone(d.risk)}>
                      {t.common.riskWords[d.risk]} {t.taxIntelligence.riskLabel}
                    </Badge>
                    <span className="text-xs text-text-tertiary">
                      {t.decisionCenter.confidencePrefix} {d.confidence}%
                    </span>
                  </div>
                  <span className="text-xs text-accent">
                    {t.decisionCenter.nextPrefix} {d.nextStep}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
