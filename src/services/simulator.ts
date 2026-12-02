import { companyKPIs } from "@/services/financial";
import { currentRate } from "@/services/fx";
import { repository } from "@/data/repository";

export interface ScenarioInputs {
  fxRate: number;
  revenueDeltaPct: number; // -1..1
  payrollDeltaPct: number;
  employeesDelta: number; // headcount added/removed, salary-weighted
  rentDeltaPct: number;
  cloudDeltaPct: number;
  interestRateDeltaPct: number; // affects debt service
  inflationDeltaPct: number; // affects opex
  taxRateDeltaPct: number; // added/subtracted from 30% ISR
  customersDeltaPct: number; // proxy for revenue via customer count
  debtDeltaMXN: number;
  capexDeltaMXN: number;
}

export function defaultScenarioInputs(): ScenarioInputs {
  const { rate } = currentRate();
  return {
    fxRate: rate,
    revenueDeltaPct: 0,
    payrollDeltaPct: 0,
    employeesDelta: 0,
    rentDeltaPct: 0,
    cloudDeltaPct: 0,
    interestRateDeltaPct: 0,
    inflationDeltaPct: 0,
    taxRateDeltaPct: 0,
    customersDeltaPct: 0,
    debtDeltaMXN: 0,
    capexDeltaMXN: 0,
  };
}

export interface ScenarioResult {
  baseline: {
    revenueMXN: number;
    ebitdaMXN: number;
    cashMXN: number;
    marginPct: number;
    taxMXN: number;
  };
  projected: {
    revenueMXN: number;
    ebitdaMXN: number;
    cashMXN: number;
    marginPct: number;
    taxMXN: number;
  };
  deltas: {
    revenuePct: number;
    ebitdaPct: number;
    cashPct: number;
    marginPtsDelta: number;
    taxPct: number;
  };
  riskScore: number; // 0-100
}

const ISR_BASE = 0.3;

export function runScenario(companyId: string, inputs: ScenarioInputs): ScenarioResult {
  const kpis = companyKPIs(companyId);
  const company = repository.company(companyId);
  const { rate: baseRate } = currentRate();

  const baseRevenue = kpis.revenueTtmMXN;
  const baseEbitda = kpis.ebitdaTtmMXN;
  const baseCash = kpis.cashMXN;
  const baseTax = Math.max(0, baseEbitda) * ISR_BASE;

  // revenue: combine direct revenue delta, customer-count proxy, and FX translation of USD-billed portion
  const fxRatePct = (inputs.fxRate - baseRate) / baseRate;
  const usdRevenuePortion = baseRevenue * company.usdRevenueShare;
  const fxRevenueImpact = usdRevenuePortion * fxRatePct;

  const revenueAfterOps =
    baseRevenue * (1 + inputs.revenueDeltaPct) * (1 + inputs.customersDeltaPct * 0.8) + fxRevenueImpact;

  const payrollBase = kpis.payrollTtmMXN;
  const avgSalary = payrollBase / Math.max(1, repository.employees(companyId).filter((e) => e.status === "Active").length);
  const payrollAfter =
    payrollBase * (1 + inputs.payrollDeltaPct) + inputs.employeesDelta * avgSalary * 12 * 0.5;

  const usdCostPortion = (payrollBase + kpis.cloudSpendTtmMXN) * company.usdExpenseShare;
  const fxCostImpact = usdCostPortion * fxRatePct;

  const rentApprox = (baseRevenue - baseEbitda) * 0.12; // rough opex slice used as "rent" proxy
  const rentAfter = rentApprox * (1 + inputs.rentDeltaPct);

  const cloudAfter = kpis.cloudSpendTtmMXN * (1 + inputs.cloudDeltaPct);

  const inflationImpact = (baseRevenue - baseEbitda) * inputs.inflationDeltaPct * 0.6;

  // higher rates raise debt service on the incremental debt taken on in this scenario
  const debtServiceOnDelta = inputs.debtDeltaMXN * 0.1 * (1 + inputs.interestRateDeltaPct);

  const costsDelta =
    (payrollAfter - payrollBase) +
    (rentAfter - rentApprox) +
    (cloudAfter - kpis.cloudSpendTtmMXN) +
    fxCostImpact +
    inflationImpact +
    debtServiceOnDelta;

  const ebitdaAfter = baseEbitda + (revenueAfterOps - baseRevenue) - costsDelta;

  const effectiveTaxRate = Math.max(0.05, Math.min(0.45, ISR_BASE + inputs.taxRateDeltaPct));
  const taxAfter = Math.max(0, ebitdaAfter) * effectiveTaxRate;

  const cashAfter = baseCash + (ebitdaAfter - baseEbitda) - (taxAfter - baseTax) - inputs.capexDeltaMXN + inputs.debtDeltaMXN;

  const marginBase = baseRevenue ? baseEbitda / baseRevenue : 0;
  const marginAfter = revenueAfterOps ? ebitdaAfter / revenueAfterOps : 0;

  const riskScore = Math.max(
    0,
    Math.min(
      100,
      50 -
        (ebitdaAfter - baseEbitda > 0 ? 15 : -15) -
        (cashAfter > baseCash ? 10 : -20) +
        Math.abs(fxRatePct) * 100 * 0.4 +
        (marginAfter < 0.1 ? 25 : 0)
    )
  );

  return {
    baseline: {
      revenueMXN: baseRevenue,
      ebitdaMXN: baseEbitda,
      cashMXN: baseCash,
      marginPct: marginBase,
      taxMXN: baseTax,
    },
    projected: {
      revenueMXN: revenueAfterOps,
      ebitdaMXN: ebitdaAfter,
      cashMXN: cashAfter,
      marginPct: marginAfter,
      taxMXN: taxAfter,
    },
    deltas: {
      revenuePct: baseRevenue ? (revenueAfterOps - baseRevenue) / baseRevenue : 0,
      ebitdaPct: baseEbitda ? (ebitdaAfter - baseEbitda) / Math.abs(baseEbitda) : 0,
      cashPct: baseCash ? (cashAfter - baseCash) / baseCash : 0,
      marginPtsDelta: (marginAfter - marginBase) * 100,
      taxPct: baseTax ? (taxAfter - baseTax) / baseTax : 0,
    },
    riskScore,
  };
}
