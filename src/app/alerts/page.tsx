import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { companyAlerts } from "@/services/alerts";
import { Card } from "@/components/ui/Card";
import { Badge, severityTone } from "@/components/ui/Badge";
import { formatDate } from "@/lib/format";
import { CalendarClock } from "lucide-react";

function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default async function AlertsPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const paramCompanyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const companyId = paramCompanyId;
  const company = repository.company(companyId);
  const alerts = companyAlerts(companyId, lang);
  const criticalCount = alerts.filter((a) => a.severity === "critical").length;
  const warningCount = alerts.filter((a) => a.severity === "warning").length;

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.alerts.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">
          {t.alerts.subtitle(company.name, alerts.length)}
          {criticalCount > 0 && (
            <span className="text-critical">
              {" "}
              · {criticalCount} {t.alerts.critical}
            </span>
          )}
          {warningCount > 0 && (
            <span className="text-warning">
              {" "}
              · {warningCount} {t.alerts.warning}
            </span>
          )}
        </p>
      </div>

      <div className="space-y-2.5">
        {alerts.map((a) => (
          <Card key={a.id} className="px-4 py-3.5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <Badge tone={severityTone(a.severity)}>{t.alerts.types[a.type]}</Badge>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-text-primary">{a.title}</div>
                  <div className="text-xs text-text-tertiary mt-0.5">{a.detail}</div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-[11px] text-text-tertiary">{t.alerts[a.severity]}</span>
                <span className="flex items-center gap-1 text-[11px] font-numeric text-text-tertiary">
                  <CalendarClock size={11} />
                  {a.isDeadline ? `${t.common.due} ` : ""}
                  {formatDate(a.date, lang)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 mt-3 pt-3 border-t border-panel-border">
              <div className="h-6 w-6 rounded-full bg-accent-soft text-accent flex items-center justify-center text-[10px] font-semibold shrink-0">
                {initials(a.ownerName)}
              </div>
              <div className="min-w-0">
                <span className="text-xs text-text-primary font-medium">{a.ownerName}</span>
                <span className="text-xs text-text-tertiary"> · {a.ownerRole}</span>
                <span className="text-[11px] text-text-tertiary block sm:inline sm:before:content-['_—_']">{a.assignmentReason}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
