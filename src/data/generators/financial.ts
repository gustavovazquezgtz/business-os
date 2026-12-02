import { Rng } from "@/lib/prng";
import type { CompanyProfile, FXPoint, MonthlyFinancial } from "@/domain/types";
import type { CompanyGenConfig } from "@/data/generators/companies";
import { APP_NOW } from "@/data/now";

function monthsBack(n: number): string[] {
  const out: string[] = [];
  const cursor = new Date(APP_NOW.getFullYear(), APP_NOW.getMonth(), 1);
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(cursor.getFullYear(), cursor.getMonth() - i, 1);
    out.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }
  return out;
}

function fxForPeriod(period: string, fxMonthly: FXPoint[]): number {
  const match = fxMonthly.find((p) => p.date.startsWith(period));
  return match ? match.rate : fxMonthly[fxMonthly.length - 1].rate;
}

export function generateCompanyFinancials(
  profile: CompanyProfile,
  cfg: CompanyGenConfig,
  fxMonthly: FXPoint[],
  years = 5
): MonthlyFinancial[] {
  const rng = new Rng(`financial-${profile.id}`);
  const periods = monthsBack(years * 12);
  const out: MonthlyFinancial[] = [];

  let cash = cfg.startingCashMXN;
  let debt = cfg.startingDebtMXN;
  let headcount = cfg.startingHeadcount;
  const monthlyGrowth = Math.pow(1 + cfg.annualGrowthRate, 1 / 12) - 1;
  let baseRevenue = cfg.baseMonthlyRevenueMXNEquivalent / Math.pow(1 + monthlyGrowth, periods.length - 1);

  periods.forEach((period, idx) => {
    const fxRate = fxForPeriod(period, fxMonthly);
    const monthIndex = Number(period.split("-")[1]) - 1;
    const seasonal = 1 + cfg.seasonalityAmplitude * Math.sin((monthIndex / 12) * Math.PI * 2 - Math.PI / 2);
    const noise = 1 + rng.gaussian(0, 0.035);
    const revenueMXN = Math.max(0, baseRevenue * seasonal * noise);
    baseRevenue *= 1 + monthlyGrowth;

    const revenueUSDShare = revenueMXN * profile.usdRevenueShare;
    const revenueUSD = Number((revenueUSDShare / fxRate).toFixed(2));

    const cogsMXN = revenueMXN * (1 - cfg.grossMarginTarget) * (1 + rng.gaussian(0, 0.02));

    if (idx % 3 === 0 && headcount < profile.headcountTarget) {
      headcount = Math.min(profile.headcountTarget, headcount + rng.int(1, 3));
    }
    const payrollMXN = headcount * cfg.avgMonthlySalaryMXN * (1 + rng.gaussian(0, 0.01));

    const opexMXN = revenueMXN * cfg.opexRatioOfRevenue * (1 + rng.gaussian(0, 0.05));
    const cloudSpendMXN = revenueMXN * cfg.cloudSpendRatioOfRevenue * (1 + rng.gaussian(0, 0.08));

    const capexMXN = idx % cfg.capexFrequencyMonths === cfg.capexFrequencyMonths - 1 ? cfg.capexAmountMXN * (1 + rng.gaussian(0, 0.15)) : 0;

    if (debt > 0) {
      debt = Math.max(0, debt - cfg.debtMonthlyAmortizationMXN);
    }

    const ebitda = revenueMXN - cogsMXN - payrollMXN - opexMXN - cloudSpendMXN;
    cash += ebitda - capexMXN - cfg.debtMonthlyAmortizationMXN * (cfg.startingDebtMXN > 0 ? 1 : 0);

    // Owner takes an annual distribution, keeping roughly a 2-month operating
    // buffer on the balance sheet rather than letting cash accumulate forever.
    const monthlyOperatingCost = (cogsMXN + payrollMXN + opexMXN + cloudSpendMXN);
    const targetBuffer = monthlyOperatingCost * 2;
    if (idx % 12 === 11 && cash > targetBuffer) {
      const distribution = (cash - targetBuffer) * rng.range(0.5, 0.75);
      cash -= distribution;
    }
    cash = Math.max(cash, 40_000);

    const arMXN = (revenueMXN * cfg.arDaysOutstanding) / 30;
    const apMXN = (opexMXN * cfg.apDaysOutstanding) / 30;

    out.push({
      companyId: profile.id,
      period,
      revenueUSD,
      revenueMXN: Number(revenueMXN.toFixed(2)),
      cogsMXN: Number(cogsMXN.toFixed(2)),
      payrollMXN: Number(payrollMXN.toFixed(2)),
      opexMXN: Number(opexMXN.toFixed(2)),
      cloudSpendMXN: Number(cloudSpendMXN.toFixed(2)),
      capexMXN: Number(capexMXN.toFixed(2)),
      cashMXN: Number(cash.toFixed(2)),
      debtMXN: Number(debt.toFixed(2)),
      arMXN: Number(arMXN.toFixed(2)),
      apMXN: Number(apMXN.toFixed(2)),
      fxRateUsedMxnPerUsd: fxRate,
    });
  });

  return out;
}
