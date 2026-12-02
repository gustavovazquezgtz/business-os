import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { BRAND_NAME } from "@/data/generators/companies";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SourceStatusCard } from "@/components/live/SourceStatusCard";
import { AutomationPolicyPanel } from "@/components/settings/AutomationPolicyPanel";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const sources = repository.dataSources();

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.settings.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">
          {BRAND_NAME} · {t.settings.subtitle}
        </p>
      </div>

      <Card>
        <CardHeader title={t.settings.rolesAccess} subtitle={t.settings.rolesAccessSubtitle} />
        <div className="space-y-2.5">
          {t.settings.roles.map((r) => (
            <div key={r.role} className="flex items-start justify-between gap-4 rounded-lg border border-panel-border px-3.5 py-3">
              <div className="flex items-center gap-2.5">
                <Badge tone="accent">{r.role}</Badge>
                <span className="text-sm text-text-primary">{r.user}</span>
              </div>
              <span className="text-xs text-text-tertiary text-right max-w-xs">{r.access}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader title={t.settings.automationPolicy} subtitle={t.settings.automationPolicySubtitle} />
        <AutomationPolicyPanel lang={lang} />
      </Card>

      <Card>
        <CardHeader title={t.settings.connectedDataSources} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sources.map((s) => (
            <SourceStatusCard key={s.id} source={s} lang={lang} />
          ))}
        </div>
      </Card>
    </div>
  );
}
