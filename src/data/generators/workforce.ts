import { Rng } from "@/lib/prng";
import type { AttendanceRecord, CompanyBranch, DailySalesPattern, Employee, StaffingRecommendation, WasteRecord } from "@/domain/types";

// Trailing-30-day attendance summary per active employee. Kitchen/Front of House
// (hourly shift staff) run higher variance than salaried Operations/Executive roles.
// El Centenario gets a deliberate penalty to tie into its known staffing-gap narrative
// (see branches.ts / decisionMemory).
export function generateAttendanceRecords(companyId: string, employees: Employee[], branches: CompanyBranch[]): AttendanceRecord[] {
  const active = employees.filter((e) => e.status === "Active");
  const totalRevenue = branches.reduce((a, b) => a + b.monthlyRevenueMXN, 0);

  function branchFor(employeeId: string): CompanyBranch {
    const rng = new Rng(`branch-assign-${employeeId}`);
    const roll = rng.range(0, totalRevenue);
    let cursor = 0;
    for (const b of branches) {
      cursor += b.monthlyRevenueMXN;
      if (roll <= cursor) return b;
    }
    return branches[branches.length - 1];
  }

  return active.map((e, i) => {
    const rng = new Rng(`attendance-${companyId}-${e.id}`);
    const branch = branchFor(e.id);
    const isHourly = e.department === "Kitchen" || e.department === "Front of House";
    const isStrained = branch.name === "El Centenario";

    const shiftsScheduled = isHourly ? rng.int(22, 26) : rng.int(20, 22);
    let absences = isHourly ? rng.int(0, 3) : rng.int(0, 1);
    let tardies = isHourly ? rng.int(0, 5) : rng.int(0, 2);
    if (isStrained) {
      absences += rng.int(1, 2);
      tardies += rng.int(1, 3);
    }
    const unexcusedAbsences = Math.min(absences, rng.int(0, absences));
    const avgMinutesLate = tardies > 0 ? rng.int(isStrained ? 12 : 6, isStrained ? 28 : 18) : 0;

    return {
      id: `${companyId}-attendance-${i + 1}`,
      companyId,
      employeeId: e.id,
      employeeName: e.name,
      role: e.role,
      branchName: branch.name,
      shiftsScheduled,
      absences,
      unexcusedAbsences,
      tardies,
      avgMinutesLate,
    };
  });
}

// category/reason keys are stable English slugs — display text lives in the i18n
// dictionary (Dict["workforce"].wasteCategories/wasteReasons) so both locales render
// correctly instead of baking one language into the seed data.
const WASTE_CATEGORIES: { categoryKey: string; reasonKeys: string[] }[] = [
  { categoryKey: "coffee-beans", reasonKeys: ["grind-excess", "scale-adjustment"] },
  { categoryKey: "bakery", reasonKeys: ["unsold-daily-batch", "stale-bread"] },
  { categoryKey: "dairy-perishables", reasonKeys: ["expired-before-rotation", "fridge-outage"] },
  { categoryKey: "produce", reasonKeys: ["natural-ripening-loss", "prep-trim-waste"] },
];

export function generateWasteRecords(companyId: string, branches: CompanyBranch[], period: string): WasteRecord[] {
  const out: WasteRecord[] = [];
  let idx = 0;
  for (const branch of branches) {
    const rng = new Rng(`waste-${companyId}-${branch.name}`);
    const isStrained = branch.name === "El Centenario";
    for (const { categoryKey, reasonKeys } of WASTE_CATEGORIES) {
      idx++;
      const purchasesMXN = Math.round(branch.monthlyRevenueMXN * rng.range(0.06, 0.11));
      const wastePct = rng.range(isStrained ? 0.05 : 0.02, isStrained ? 0.095 : 0.055);
      out.push({
        id: `${companyId}-waste-${idx}`,
        companyId,
        branchName: branch.name,
        categoryKey,
        period,
        wastedMXN: Math.round(purchasesMXN * wastePct),
        purchasesMXN,
        reasonKey: rng.pick(reasonKeys),
      });
    }
  }
  return out;
}

// Hand-shaped weekly pattern for an all-day breakfast/lunch café in a tourist
// destination: weekend brunch surge, midweek lull, Friday building toward it.
// Day labels are translated at render time via Dict["workforce"].days.
export function generateDailySalesPatterns(companyId: string): DailySalesPattern[] {
  const pattern: { dayOfWeek: DailySalesPattern["dayOfWeek"]; indexVsAverage: number }[] = [
    { dayOfWeek: "Monday", indexVsAverage: 0.78 },
    { dayOfWeek: "Tuesday", indexVsAverage: 0.74 },
    { dayOfWeek: "Wednesday", indexVsAverage: 0.86 },
    { dayOfWeek: "Thursday", indexVsAverage: 0.95 },
    { dayOfWeek: "Friday", indexVsAverage: 1.14 },
    { dayOfWeek: "Saturday", indexVsAverage: 1.38 },
    { dayOfWeek: "Sunday", indexVsAverage: 1.29 },
  ];
  return pattern.map((p) => ({
    companyId,
    dayOfWeek: p.dayOfWeek,
    indexVsAverage: p.indexVsAverage,
    avgTicketCount: Math.round(180 * p.indexVsAverage),
  }));
}

// `key` looks up the timeframe/recommendation/rationale text in
// Dict["workforce"].staffingText — branchName and action need no translation
// (branch names are proper nouns; action is a fixed enum rendered via a label map).
export function generateStaffingRecommendations(companyId: string): StaffingRecommendation[] {
  const recs: Omit<StaffingRecommendation, "id" | "companyId">[] = [
    { key: "flagship-weekend", branchName: "El Médano (Flagship)", action: "Add staff" },
    { key: "marina-weekend-early", branchName: "Marina", action: "Add staff" },
    { key: "centenario-midweek", branchName: "El Centenario", action: "Reduce staff" },
    { key: "loreto-maintain", branchName: "Malecón Loreto", action: "Maintain" },
    { key: "pescadero-weekend", branchName: "Pescadero", action: "Add staff" },
    { key: "groupwide-tuesday", branchName: "Group-wide", action: "Reduce staff" },
  ];
  return recs.map((r, i) => ({ ...r, id: `${companyId}-staffing-${i + 1}`, companyId }));
}
