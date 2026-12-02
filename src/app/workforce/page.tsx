import { UserPlus, UserMinus, Equal } from "lucide-react";
import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { attendanceSummary, wasteSummary, dailySalesPatterns, staffingRecommendations } from "@/services/workforce";
import { menuPerformance } from "@/services/menu";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DataTable } from "@/components/ui/DataTable";
import { formatMXN } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { StaffingRecommendation } from "@/domain/types";

function actionTone(action: StaffingRecommendation["action"]) {
  switch (action) {
    case "Add staff":
      return "positive" as const;
    case "Reduce staff":
      return "warning" as const;
    default:
      return "neutral" as const;
  }
}

function actionIcon(action: StaffingRecommendation["action"]) {
  switch (action) {
    case "Add staff":
      return UserPlus;
    case "Reduce staff":
      return UserMinus;
    default:
      return Equal;
  }
}

export default async function WorkforcePage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const companyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const company = repository.company(companyId);

  const attendance = attendanceSummary(companyId);
  const waste = wasteSummary(companyId);
  const days = dailySalesPatterns(companyId);
  const recs = staffingRecommendations(companyId);
  const menu = menuPerformance(companyId);

  const activeStaff = attendance.employees.length;
  const avgMinutesLate = attendance.employees.filter((e) => e.tardies > 0).length
    ? Math.round(
        attendance.employees.reduce((a, e) => a + e.avgMinutesLate * e.tardies, 0) /
          Math.max(1, attendance.employees.reduce((a, e) => a + e.tardies, 0))
      )
    : 0;
  const needsAttention = [...attendance.employees].sort((a, b) => (b.absences + b.tardies) - (a.absences + a.tardies)).slice(0, 8);
  const maxIndex = Math.max(...days.map((d) => d.indexVsAverage));

  const actionLabel: Record<StaffingRecommendation["action"], string> = {
    "Add staff": t.workforce.actionAdd,
    "Reduce staff": t.workforce.actionReduce,
    Maintain: t.workforce.actionMaintain,
  };

  const attendanceRows = attendance.branchSummaries.map((b) => ({
    branchName: b.branchName,
    employeeCount: b.employeeCount,
    absenceRatePct: Number(b.absenceRatePct.toFixed(1)),
    absenceRateTone: b.absenceRatePct > 6 ? "negative" : undefined,
    totalTardies: b.totalTardies,
    avgMinutesLate: b.avgMinutesLate,
  }));
  const attendanceColumns = [
    { key: "branchName", label: t.workforce.branch, sortable: true, format: "text" as const, widthClassName: "w-[32%]" },
    { key: "employeeCount", label: t.workforce.employeesCol, sortable: true, align: "right" as const, format: "number" as const, widthClassName: "w-[14%]" },
    { key: "absenceRatePct", label: t.workforce.absenceRateCol, sortable: true, align: "right" as const, format: "percent1" as const, toneKey: "absenceRateTone", widthClassName: "w-[20%]" },
    { key: "totalTardies", label: t.workforce.tardiesCol, sortable: true, align: "right" as const, format: "number" as const, widthClassName: "w-[16%]" },
    { key: "avgMinutesLate", label: t.workforce.avgLateCol, sortable: true, align: "right" as const, format: "minutes" as const, widthClassName: "w-[18%]" },
  ];

  const wasteRows = waste.records.map((r) => ({
    id: r.id,
    branchName: r.branchName,
    categoryKey: r.categoryKey,
    categoryLabel: t.workforce.wasteCategories[r.categoryKey],
    wastedMXN: r.wastedMXN,
    wastedTone: r.wastedMXN / r.purchasesMXN > 0.06 ? "negative" : undefined,
    reasonLabel: t.workforce.wasteReasons[r.reasonKey],
  }));
  const wasteColumns = [
    { key: "branchName", label: t.workforce.branch, sortable: true, format: "text" as const, widthClassName: "w-[18%]" },
    { key: "categoryLabel", label: t.workforce.category, sortable: true, format: "text" as const, widthClassName: "w-[18%]" },
    { key: "wastedMXN", label: t.workforce.wasted, sortable: true, align: "right" as const, format: "currency-mxn-compact" as const, toneKey: "wastedTone", widthClassName: "w-[14%]" },
    { key: "reasonLabel", label: t.workforce.reason, format: "text" as const, widthClassName: "w-[50%]" },
  ];
  const wasteFilters = [
    {
      key: "branchName",
      allLabel: t.workforce.allBranches,
      options: attendance.branchSummaries.map((b) => ({ value: b.branchName, label: b.branchName })),
    },
    {
      key: "categoryKey",
      allLabel: t.workforce.allCategories,
      options: Object.entries(t.workforce.wasteCategories).map(([value, label]) => ({ value, label })),
    },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.workforce.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{t.workforce.subtitle(company.name)}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <div className="text-xs text-text-tertiary mb-1.5">{t.workforce.activeStaff}</div>
          <div className="text-2xl font-semibold text-text-primary">{activeStaff}</div>
        </Card>
        <Card>
          <div className="text-xs text-text-tertiary mb-1.5">{t.workforce.absenceRate}</div>
          <div className={cn("text-2xl font-semibold", attendance.groupAbsenceRatePct > 6 ? "text-negative" : "text-positive")}>
            {attendance.groupAbsenceRatePct.toFixed(1)}%
          </div>
        </Card>
        <Card>
          <div className="text-xs text-text-tertiary mb-1.5">{t.workforce.avgMinutesLate}</div>
          <div className="text-2xl font-semibold text-text-primary">{avgMinutesLate}</div>
        </Card>
        <Card>
          <div className="text-xs text-text-tertiary mb-1.5">{t.workforce.wasteThisMonth}</div>
          <div className={cn("text-2xl font-semibold", waste.totalWastedPctOfPurchases > 6 ? "text-negative" : "text-warning")}>
            {formatMXN(waste.totalWastedMXN, { compact: true })}
          </div>
          <div className="text-[11px] text-text-tertiary mt-0.5">{t.workforce.pctOfPurchases(`${waste.totalWastedPctOfPurchases.toFixed(1)}%`)}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title={t.workforce.bestWorstDays} subtitle={t.workforce.bestWorstDaysSubtitle} />
          <div className="space-y-2">
            {days.map((d) => (
              <div key={d.dayOfWeek} className="flex items-center gap-2.5 text-xs">
                <span className="w-20 text-text-secondary">{t.workforce.days[d.dayOfWeek]}</span>
                <div className="flex-1 h-2 rounded-full bg-text-tertiary/10 overflow-hidden">
                  <div
                    className={cn("h-full rounded-full", d.indexVsAverage >= 1 ? "bg-positive" : "bg-warning")}
                    style={{ width: `${(d.indexVsAverage / maxIndex) * 100}%` }}
                  />
                </div>
                <span className="w-14 text-right font-numeric text-text-primary">{d.indexVsAverage.toFixed(2)}x</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title={t.workforce.staffingRecommendations} subtitle={t.workforce.staffingRecommendationsSubtitle} />
          <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
            {recs.map((r) => {
              const Icon = actionIcon(r.action);
              const text = t.workforce.staffingText[r.key];
              return (
                <div key={r.id} className="rounded-lg border border-panel-border px-3 py-2.5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="text-sm font-medium text-text-primary">
                      {r.branchName === "Group-wide" ? t.workforce.groupWide : r.branchName}
                    </span>
                    <Badge tone={actionTone(r.action)}>
                      <Icon size={11} className="mr-0.5" />
                      {actionLabel[r.action]}
                    </Badge>
                  </div>
                  <p className="text-xs text-text-tertiary mb-1">{text.timeframe}</p>
                  <p className="text-xs text-text-secondary leading-relaxed">{text.recommendation}</p>
                  <p className="text-[11px] text-text-tertiary mt-1 italic">{text.rationale}</p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title={t.workforce.attendanceByBranch} />
          <DataTable
            columns={attendanceColumns}
            rows={attendanceRows}
            rowKey="branchName"
            defaultSortKey="absenceRatePct"
            defaultSortDir="desc"
            emptyLabel={t.workforce.noResults}
          />
        </Card>

        <Card>
          <CardHeader title={t.workforce.needsAttention} subtitle={t.workforce.needsAttentionSubtitle} />
          <div className="space-y-2">
            {needsAttention.map((e) => (
              <div key={e.id} className="flex items-center justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <div className="text-text-primary font-medium truncate">{e.employeeName}</div>
                  <div className="text-text-tertiary">
                    {e.role} · {e.branchName}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 font-numeric">
                  <Badge tone={e.absences >= 2 ? "negative" : "neutral"}>{e.absences} abs</Badge>
                  <Badge tone={e.tardies >= 3 ? "warning" : "neutral"}>{e.tardies} late</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title={t.workforce.wasteByBranch} subtitle={t.workforce.wasteByBranchSubtitle} />
        <DataTable
          columns={wasteColumns}
          rows={wasteRows}
          rowKey="id"
          filters={wasteFilters}
          defaultSortKey="wastedMXN"
          defaultSortDir="desc"
          emptyLabel={t.workforce.noResults}
          resultCountTemplate={t.workforce.showingResults}
        />
      </Card>

      <Card>
        <CardHeader title={t.workforce.menuPerformance} subtitle={t.workforce.menuPerformanceSubtitle} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-positive mb-2.5">{t.workforce.bestSellers}</h3>
            <div className="space-y-2">
              {menu.bestSellers.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="text-text-primary font-medium truncate">{item.name}</div>
                    <div className="text-text-tertiary">{t.workforce.menuCategories[item.categoryKey]}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-numeric text-text-secondary">{t.workforce.unitsSold(item.unitsSoldMonthly)}</div>
                    <div className="font-numeric text-positive">+{(item.momChangePct * 100).toFixed(0)}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-negative mb-2.5">{t.workforce.slowMovers}</h3>
            <div className="space-y-2">
              {menu.worstSellers.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="text-text-primary font-medium truncate">{item.name}</div>
                    <div className="text-text-tertiary">{t.workforce.menuCategories[item.categoryKey]}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-numeric text-text-secondary">{t.workforce.unitsSold(item.unitsSoldMonthly)}</div>
                    <div className="font-numeric text-negative">{(item.momChangePct * 100).toFixed(0)}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
