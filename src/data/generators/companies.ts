import type { CompanyProfile } from "@/domain/types";

// Single-business demo: London Bistro Café, a real all-day breakfast/lunch café in
// Cabo San Lucas, Baja California Sur (single real-world location at Av. del Pescador,
// El Médano), fictionally expanded here into a 9-branch group for demo purposes.
export const COMPANY_PROFILES: CompanyProfile[] = [
  {
    id: "london-bistro-cafe",
    name: "London Bistro Café",
    industry: "Café & Bakery",
    location: "Cabo San Lucas, Baja California Sur",
    country: "Mexico",
    reportingCurrency: "MXN",
    foundedYear: 2015,
    description:
      "All-day breakfast and lunch café serving traditional dishes made from fresh ingredients, grown from its original El Médano location in Cabo San Lucas into a 9-branch group across the Los Cabos corridor, La Paz, Loreto, and Todos Santos.",
    usdRevenueShare: 0.15,
    usdExpenseShare: 0.08,
    headcountTarget: 58,
    color: "#C97B3D",
  },
];

export const BRAND_NAME = "London Bistro Café";
export const OWNER_NAME = "Gustavo";
export const FLAGSHIP_COMPANY_ID = "london-bistro-cafe";

export interface CompanyGenConfig {
  companyId: string;
  baseMonthlyRevenueMXNEquivalent: number;
  annualGrowthRate: number;
  seasonalityAmplitude: number;
  grossMarginTarget: number;
  opexRatioOfRevenue: number;
  cloudSpendRatioOfRevenue: number;
  avgMonthlySalaryMXN: number;
  startingHeadcount: number;
  startingCashMXN: number;
  startingDebtMXN: number;
  debtMonthlyAmortizationMXN: number;
  capexFrequencyMonths: number;
  capexAmountMXN: number;
  arDaysOutstanding: number;
  apDaysOutstanding: number;
}

export const GEN_CONFIGS: Record<string, CompanyGenConfig> = {
  "london-bistro-cafe": {
    companyId: "london-bistro-cafe",
    baseMonthlyRevenueMXNEquivalent: 2_000_000,
    annualGrowthRate: 0.12,
    seasonalityAmplitude: 0.15,
    grossMarginTarget: 0.68,
    opexRatioOfRevenue: 0.2,
    cloudSpendRatioOfRevenue: 0.008,
    avgMonthlySalaryMXN: 12_500,
    startingHeadcount: 16,
    startingCashMXN: 220_000,
    startingDebtMXN: 900_000,
    debtMonthlyAmortizationMXN: 14_000,
    capexFrequencyMonths: 10,
    capexAmountMXN: 120_000,
    arDaysOutstanding: 8,
    apDaysOutstanding: 28,
  },
};
