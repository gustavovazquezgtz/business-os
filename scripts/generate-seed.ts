import { writeFileSync, mkdirSync } from "fs";
import path from "path";
import { COMPANY_PROFILES, GEN_CONFIGS } from "@/data/generators/companies";
import { generateFXHistoryMonthly, generateFXHistoryDaily } from "@/data/generators/fx";
import { generateCompanyFinancials } from "@/data/generators/financial";
import { generateEmployees, generateCustomers, generateVendors } from "@/data/generators/people";
import { generateBranches } from "@/data/generators/branches";
import { generateReviews } from "@/data/generators/reviews";
import {
  generateAttendanceRecords,
  generateWasteRecords,
  generateDailySalesPatterns,
  generateStaffingRecommendations,
} from "@/data/generators/workforce";
import { generateMenuItemSales } from "@/data/generators/menu";
import {
  generateDataSources,
  generateDecisionMemory,
  generateLocationScores,
  generateOpportunityRadar,
  nowLabel,
} from "@/data/generators/misc";
import { APP_NOW } from "@/data/now";
import type { SeedBundle } from "@/domain/types";

function main() {
  const fxHistoryMonthly = generateFXHistoryMonthly();
  const anchorRate = fxHistoryMonthly[fxHistoryMonthly.length - 1].rate;
  const fxHistoryDaily = generateFXHistoryDaily(anchorRate);

  const financials = COMPANY_PROFILES.flatMap((p) =>
    generateCompanyFinancials(p, GEN_CONFIGS[p.id], fxHistoryMonthly)
  );
  const employees = COMPANY_PROFILES.flatMap((p) => generateEmployees(p, GEN_CONFIGS[p.id]));
  const customers = COMPANY_PROFILES.flatMap((p) => generateCustomers(p));
  const vendors = COMPANY_PROFILES.flatMap((p) => {
    const lastFinancial = financials.filter((f) => f.companyId === p.id).at(-1);
    return generateVendors(p, lastFinancial ? lastFinancial.opexMXN : 200_000);
  });
  const decisionMemory = COMPANY_PROFILES.flatMap((p) => generateDecisionMemory(p.id));
  const branches = COMPANY_PROFILES.flatMap((p) => generateBranches(p.id));
  const reviews = COMPANY_PROFILES.flatMap((p) => generateReviews(p.id));

  const currentPeriod = `${APP_NOW.getFullYear()}-${String(APP_NOW.getMonth() + 1).padStart(2, "0")}`;
  const attendanceRecords = COMPANY_PROFILES.flatMap((p) =>
    generateAttendanceRecords(p.id, employees.filter((e) => e.companyId === p.id), branches.filter((b) => b.companyId === p.id))
  );
  const wasteRecords = COMPANY_PROFILES.flatMap((p) =>
    generateWasteRecords(p.id, branches.filter((b) => b.companyId === p.id), currentPeriod)
  );
  const dailySalesPatterns = COMPANY_PROFILES.flatMap((p) => generateDailySalesPatterns(p.id));
  const staffingRecommendations = COMPANY_PROFILES.flatMap((p) => generateStaffingRecommendations(p.id));
  const menuItemSales = COMPANY_PROFILES.flatMap((p) => generateMenuItemSales(p.id));

  const bundle: SeedBundle = {
    companies: COMPANY_PROFILES,
    financials,
    employees,
    customers,
    vendors,
    fxHistoryMonthly,
    fxHistoryDaily,
    dataSources: generateDataSources(),
    decisionMemory,
    locationScores: generateLocationScores(),
    opportunityRadar: generateOpportunityRadar(),
    branches,
    reviews,
    attendanceRecords,
    wasteRecords,
    dailySalesPatterns,
    staffingRecommendations,
    menuItemSales,
    generatedAt: nowLabel(),
  };

  const outDir = path.join(process.cwd(), "src", "data", "seed");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(path.join(outDir, "bundle.json"), JSON.stringify(bundle));
  console.log(
    `Seed generated: ${financials.length} monthly financial rows, ${employees.length} employees, ${customers.length} customers, ${vendors.length} vendors, ${branches.length} branches, ${reviews.length} reviews, ${attendanceRecords.length} attendance records, ${wasteRecords.length} waste records, ${menuItemSales.length} menu items, ${fxHistoryMonthly.length} FX monthly points.`
  );
}

main();
