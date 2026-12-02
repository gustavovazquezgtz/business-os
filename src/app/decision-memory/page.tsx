import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { pick } from "@/lib/i18n/bilingual";
import { repository } from "@/data/repository";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const RESULT_TONE = {
  SUCCESS: "positive",
  PARTIAL: "warning",
  MISSED: "negative",
  PENDING: "neutral",
} as const;

export default async function DecisionMemoryPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const paramCompanyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const companyId = paramCompanyId;
  const company = repository.company(companyId);
  const entries = repository.decisionMemory(companyId);

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.decisionMemory.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{t.decisionMemory.subtitle(company.name)}</p>
      </div>

      <div className="space-y-3">
        {entries.map((e) => (
          <Card key={e.id}>
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="text-sm font-semibold text-text-primary">{pick(e.decision, lang)}</h3>
              <Badge tone={RESULT_TONE[e.result]}>{t.decisionMemory.resultWords[e.result]}</Badge>
            </div>
            <p className="text-xs text-text-tertiary mb-3">{e.date}</p>
            <p className="text-sm text-text-secondary leading-relaxed mb-3">{pick(e.reason, lang)}</p>
            <div className="grid grid-cols-2 gap-4 text-xs pt-3 border-t border-panel-border">
              <div>
                <div className="text-text-tertiary mb-1">{t.decisionMemory.expected}</div>
                <div className="text-text-primary">{pick(e.expectedOutcome, lang)}</div>
              </div>
              <div>
                <div className="text-text-tertiary mb-1">{t.decisionMemory.actual}</div>
                <div className="text-text-primary">{pick(e.actualOutcome, lang)}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
