import { repository } from "@/data/repository";
import type { AttendanceRecord, DailySalesPattern, StaffingRecommendation, WasteRecord } from "@/domain/types";

export interface BranchAttendanceSummary {
  branchName: string;
  employeeCount: number;
  totalShifts: number;
  totalAbsences: number;
  absenceRatePct: number;
  totalTardies: number;
  avgMinutesLate: number;
}

export interface AttendanceSummary {
  employees: AttendanceRecord[];
  groupAbsenceRatePct: number;
  groupTardyRatePct: number;
  branchSummaries: BranchAttendanceSummary[];
  worstBranch: BranchAttendanceSummary;
}

export function attendanceSummary(companyId: string): AttendanceSummary {
  const employees = repository.attendanceRecords(companyId);
  const totalShifts = employees.reduce((a, e) => a + e.shiftsScheduled, 0);
  const totalAbsences = employees.reduce((a, e) => a + e.absences, 0);
  const totalTardies = employees.reduce((a, e) => a + e.tardies, 0);

  const branchNames = Array.from(new Set(employees.map((e) => e.branchName)));
  const branchSummaries: BranchAttendanceSummary[] = branchNames
    .map((branchName) => {
      const inBranch = employees.filter((e) => e.branchName === branchName);
      const shifts = inBranch.reduce((a, e) => a + e.shiftsScheduled, 0);
      const absences = inBranch.reduce((a, e) => a + e.absences, 0);
      const tardies = inBranch.reduce((a, e) => a + e.tardies, 0);
      const lateMinutesSum = inBranch.reduce((a, e) => a + e.avgMinutesLate * e.tardies, 0);
      return {
        branchName,
        employeeCount: inBranch.length,
        totalShifts: shifts,
        totalAbsences: absences,
        absenceRatePct: shifts ? (absences / shifts) * 100 : 0,
        totalTardies: tardies,
        avgMinutesLate: tardies ? Math.round(lateMinutesSum / tardies) : 0,
      };
    })
    .sort((a, b) => b.absenceRatePct - a.absenceRatePct);

  return {
    employees,
    groupAbsenceRatePct: totalShifts ? (totalAbsences / totalShifts) * 100 : 0,
    groupTardyRatePct: totalShifts ? (totalTardies / totalShifts) * 100 : 0,
    branchSummaries,
    worstBranch: branchSummaries[0],
  };
}

export interface WasteSummary {
  records: WasteRecord[];
  totalWastedMXN: number;
  totalPurchasesMXN: number;
  totalWastedPctOfPurchases: number;
  byBranch: { branchName: string; wastedMXN: number; purchasesMXN: number; pct: number }[];
  worstCategory: WasteRecord;
}

export function wasteSummary(companyId: string): WasteSummary {
  const records = repository.wasteRecords(companyId);
  const totalWastedMXN = records.reduce((a, r) => a + r.wastedMXN, 0);
  const totalPurchasesMXN = records.reduce((a, r) => a + r.purchasesMXN, 0);

  const branchNames = Array.from(new Set(records.map((r) => r.branchName)));
  const byBranch = branchNames
    .map((branchName) => {
      const inBranch = records.filter((r) => r.branchName === branchName);
      const wastedMXN = inBranch.reduce((a, r) => a + r.wastedMXN, 0);
      const purchasesMXN = inBranch.reduce((a, r) => a + r.purchasesMXN, 0);
      return { branchName, wastedMXN, purchasesMXN, pct: purchasesMXN ? (wastedMXN / purchasesMXN) * 100 : 0 };
    })
    .sort((a, b) => b.pct - a.pct);

  const worstCategory = [...records].sort((a, b) => b.wastedMXN / b.purchasesMXN - a.wastedMXN / a.purchasesMXN)[0];

  return {
    records,
    totalWastedMXN,
    totalPurchasesMXN,
    totalWastedPctOfPurchases: totalPurchasesMXN ? (totalWastedMXN / totalPurchasesMXN) * 100 : 0,
    byBranch,
    worstCategory,
  };
}

export function dailySalesPatterns(companyId: string): DailySalesPattern[] {
  return repository.dailySalesPatterns(companyId);
}

export function bestAndWorstDays(companyId: string): { best: DailySalesPattern; worst: DailySalesPattern } {
  const patterns = dailySalesPatterns(companyId);
  const sorted = [...patterns].sort((a, b) => b.indexVsAverage - a.indexVsAverage);
  return { best: sorted[0], worst: sorted[sorted.length - 1] };
}

export function staffingRecommendations(companyId: string): StaffingRecommendation[] {
  return repository.staffingRecommendations(companyId);
}
