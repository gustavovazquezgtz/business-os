import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { pick } from "@/lib/i18n/bilingual";
import { repository } from "@/data/repository";
import { BRAND_NAME } from "@/data/generators/companies";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatMXN, formatPctPlain, formatUSD } from "@/lib/format";

export default async function OpportunityRadarPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const opportunities = repository.opportunityRadar();

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.opportunityRadar.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">
          {BRAND_NAME} · {t.opportunityRadar.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[...opportunities].sort((a, b) => b.aiScore - a.aiScore).map((o) => {
          const fmt = o.currency === "USD" ? formatUSD : formatMXN;
          return (
            <Card key={o.id}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span className="text-[11px] text-text-tertiary uppercase tracking-wide">{pick(o.category, lang)}</span>
                  <h3 className="text-sm font-semibold text-text-primary mt-0.5">{pick(o.title, lang)}</h3>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-numeric text-xl font-bold text-accent">{o.aiScore}</div>
                  <div className="text-[10px] text-text-tertiary">{t.opportunityRadar.aiScore}</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs my-3 py-3 border-y border-panel-border">
                <div>
                  <div className="text-text-tertiary mb-0.5">{t.opportunityRadar.revenue}</div>
                  <div className="font-numeric text-text-primary">{fmt(o.revenue, { compact: true })}</div>
                </div>
                <div>
                  <div className="text-text-tertiary mb-0.5">{t.opportunityRadar.ebitdaMargin}</div>
                  <div className="font-numeric text-text-primary">{formatPctPlain(o.ebitdaMargin)}</div>
                </div>
                <div>
                  <div className="text-text-tertiary mb-0.5">{t.opportunityRadar.askingPrice}</div>
                  <div className="font-numeric text-text-primary">{fmt(o.askingPrice, { compact: true })}</div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-text-tertiary uppercase tracking-wide mb-1">{t.opportunityRadar.whyItFits}</div>
                {o.reasons.map((r, i) => (
                  <div key={i} className="text-xs text-text-secondary flex items-start gap-1.5">
                    <span className="text-accent mt-0.5">·</span> {pick(r, lang)}
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <Badge tone="accent">{t.opportunityRadar.demoOpportunity}</Badge>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
