import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { optimizationOpportunities } from "@/services/optimization";
import { Card } from "@/components/ui/Card";
import { Badge, priorityTone } from "@/components/ui/Badge";
import { formatMXN } from "@/lib/format";

export default async function OptimizationPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const paramCompanyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const companyId = paramCompanyId;
  const company = repository.company(companyId);
  const opportunities = optimizationOpportunities(companyId, lang);
  const totalImpact = opportunities.reduce((a, o) => a + o.annualImpactMXN, 0);

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.optimization.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{t.optimization.subtitle(company.name, opportunities.length, formatMXN(totalImpact, { compact: true }))}</p>
      </div>

      <div className="space-y-4">
        {opportunities.map((o) => (
          <Card key={o.id}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <Badge tone={priorityTone(o.priority)}>{t.common.priorityWords[o.priority]}</Badge>
                  <span className="text-xs text-text-tertiary">{o.category}</span>
                </div>
                <h3 className="text-sm font-semibold text-text-primary mb-1.5">{o.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-3">{o.description}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-text-tertiary">
                  {o.evidence.map((e, i) => (
                    <span key={i}>· {e}</span>
                  ))}
                </div>
              </div>
              <div className="text-right shrink-0 w-40">
                <div className="font-numeric text-lg font-semibold text-positive">{formatMXN(o.annualImpactMXN, { compact: true })}</div>
                <div className="text-xs text-text-tertiary mb-2">{t.optimization.perYear}</div>
                <div className="text-xs text-text-secondary">
                  {t.common.confidence}: {o.confidence}%
                </div>
                <div className="text-xs text-text-secondary">
                  {t.common.difficulty}: {t.common.riskWords[o.difficulty]}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
