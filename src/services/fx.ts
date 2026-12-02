import { repository } from "@/data/repository";
import type { FXPoint } from "@/domain/types";
import { companyKPIs, trailing12 } from "@/services/financial";

export type FXRange = "90d" | "5y" | "10y" | "20y";

export function fxSeriesByRange(range: FXRange): FXPoint[] {
  const all = repository.fxMonthly();
  const daily = repository.fxDaily();
  if (range === "90d") return daily;
  const years = range === "5y" ? 5 : range === "10y" ? 10 : 20;
  return all.slice(-years * 12);
}

export function currentRate(): { rate: number; asOf: string } {
  const daily = repository.fxDaily();
  const last = daily[daily.length - 1];
  return { rate: last.rate, asOf: last.date };
}

export interface FXStats {
  avg: number;
  high: number;
  low: number;
  stdevPct: number;
  changeYtdPct: number;
}

export function fxStats(range: FXRange): FXStats {
  const series = fxSeriesByRange(range);
  const rates = series.map((p) => p.rate);
  const avg = rates.reduce((a, b) => a + b, 0) / rates.length;
  const variance = rates.reduce((a, b) => a + (b - avg) ** 2, 0) / rates.length;
  const stdev = Math.sqrt(variance);
  const first = rates[0];
  const last = rates[rates.length - 1];
  return {
    avg,
    high: Math.max(...rates),
    low: Math.min(...rates),
    stdevPct: avg ? stdev / avg : 0,
    changeYtdPct: first ? (last - first) / first : 0,
  };
}

export interface FXExposure {
  companyId: string;
  usdRevenueShare: number;
  usdExpenseShare: number;
  netUsdExposureMXN: number; // positive = net USD receiver (benefits from peso weakening)
  payrollExposureMXN: number; // payroll paid in MXN while revenue is in USD -> exposure
  revenueTtmUSDEquivalent: number;
}

export function fxExposure(companyId: string): FXExposure {
  const company = repository.company(companyId);
  const kpis = companyKPIs(companyId);
  const ttm = trailing12(companyId);
  const revenueTtmUSDEquivalent = ttm.reduce((a, r) => a + r.revenueUSD, 0);
  const usdRevenue = kpis.revenueTtmMXN * company.usdRevenueShare;
  const usdExpenses = (kpis.payrollTtmMXN + kpis.cloudSpendTtmMXN) * company.usdExpenseShare;
  return {
    companyId,
    usdRevenueShare: company.usdRevenueShare,
    usdExpenseShare: company.usdExpenseShare,
    netUsdExposureMXN: usdRevenue - usdExpenses,
    payrollExposureMXN: kpis.payrollTtmMXN * (1 - company.usdExpenseShare),
    revenueTtmUSDEquivalent,
  };
}

export interface FXScenarioResult {
  newRate: number;
  ratePct: number;
  revenueImpactMXN: number;
  ebitdaImpactMXN: number;
  marginImpactPct: number;
}

export function fxScenario(companyId: string, newRate: number): FXScenarioResult {
  const { rate: baseRate } = currentRate();
  const exposure = fxExposure(companyId);
  const kpis = companyKPIs(companyId);
  const ratePct = (newRate - baseRate) / baseRate;

  // Revenue billed in USD converts to more/less MXN as the rate moves;
  // USD-denominated costs (cloud, some payroll) become more/less expensive in MXN terms.
  const usdRevenueMXNBase = kpis.revenueTtmMXN * exposure.usdRevenueShare;
  const usdCostsMXNBase = (kpis.payrollTtmMXN + kpis.cloudSpendTtmMXN) * exposure.usdExpenseShare;

  const revenueImpactMXN = usdRevenueMXNBase * ratePct;
  const costImpactMXN = usdCostsMXNBase * ratePct;
  const ebitdaImpactMXN = revenueImpactMXN - costImpactMXN;

  return {
    newRate,
    ratePct,
    revenueImpactMXN,
    ebitdaImpactMXN,
    marginImpactPct: kpis.revenueTtmMXN ? ebitdaImpactMXN / kpis.revenueTtmMXN : 0,
  };
}
