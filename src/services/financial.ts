import { repository } from "@/data/repository";
import type { MonthlyFinancial } from "@/domain/types";

export interface PLRow extends MonthlyFinancial {
  ebitdaMXN: number;
  grossProfitMXN: number;
  grossMarginPct: number;
  ebitdaMarginPct: number;
}

export function monthlyPL(companyId: string): PLRow[] {
  return repository.financials(companyId).map((f) => {
    const grossProfitMXN = f.revenueMXN - f.cogsMXN;
    const ebitdaMXN = grossProfitMXN - f.payrollMXN - f.opexMXN - f.cloudSpendMXN;
    return {
      ...f,
      grossProfitMXN: Number(grossProfitMXN.toFixed(2)),
      ebitdaMXN: Number(ebitdaMXN.toFixed(2)),
      grossMarginPct: f.revenueMXN ? grossProfitMXN / f.revenueMXN : 0,
      ebitdaMarginPct: f.revenueMXN ? ebitdaMXN / f.revenueMXN : 0,
    };
  });
}

export function trailing12(companyId: string): PLRow[] {
  return monthlyPL(companyId).slice(-12);
}

export function latestMonth(companyId: string): PLRow {
  const rows = monthlyPL(companyId);
  return rows[rows.length - 1];
}

export function priorMonth(companyId: string): PLRow {
  const rows = monthlyPL(companyId);
  return rows[rows.length - 2];
}

export interface CompanyKPIs {
  companyId: string;
  cashMXN: number;
  debtMXN: number;
  arMXN: number;
  apMXN: number;
  revenueTtmMXN: number;
  ebitdaTtmMXN: number;
  ebitdaMarginTtmPct: number;
  revenueMomPct: number;
  capexTtmMXN: number;
  payrollTtmMXN: number;
  cloudSpendTtmMXN: number;
  cashRunwayMonths: number;
}

export function companyKPIs(companyId: string): CompanyKPIs {
  const rows = monthlyPL(companyId);
  const last = rows[rows.length - 1];
  const prior = rows[rows.length - 2];
  const ttm = rows.slice(-12);
  const revenueTtmMXN = sum(ttm.map((r) => r.revenueMXN));
  const ebitdaTtmMXN = sum(ttm.map((r) => r.ebitdaMXN));
  const capexTtmMXN = sum(ttm.map((r) => r.capexMXN));
  const payrollTtmMXN = sum(ttm.map((r) => r.payrollMXN));
  const cloudSpendTtmMXN = sum(ttm.map((r) => r.cloudSpendMXN));
  const monthlyEbitdaAvg = ebitdaTtmMXN / 12;

  return {
    companyId,
    cashMXN: last.cashMXN,
    debtMXN: last.debtMXN,
    arMXN: last.arMXN,
    apMXN: last.apMXN,
    revenueTtmMXN,
    ebitdaTtmMXN,
    ebitdaMarginTtmPct: revenueTtmMXN ? ebitdaTtmMXN / revenueTtmMXN : 0,
    revenueMomPct: prior?.revenueMXN ? (last.revenueMXN - prior.revenueMXN) / prior.revenueMXN : 0,
    capexTtmMXN,
    payrollTtmMXN,
    cloudSpendTtmMXN,
    cashRunwayMonths: monthlyEbitdaAvg < 0 ? last.cashMXN / Math.abs(monthlyEbitdaAvg) : Infinity,
  };
}

export interface PortfolioKPIs {
  revenueTtmMXN: number;
  ebitdaTtmMXN: number;
  cashMXN: number;
  debtMXN: number;
  companyCount: number;
}

export function portfolioKPIs(): PortfolioKPIs {
  const companies = repository.companies();
  const perCompany = companies.map((c) => companyKPIs(c.id));
  return {
    revenueTtmMXN: sum(perCompany.map((k) => k.revenueTtmMXN)),
    ebitdaTtmMXN: sum(perCompany.map((k) => k.ebitdaTtmMXN)),
    cashMXN: sum(perCompany.map((k) => k.cashMXN)),
    debtMXN: sum(perCompany.map((k) => k.debtMXN)),
    companyCount: companies.length,
  };
}

export function sum(nums: number[]): number {
  return Number(nums.reduce((a, b) => a + b, 0).toFixed(2));
}
