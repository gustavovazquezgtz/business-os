export type Currency = "USD" | "MXN";

// For hand-authored content baked into the static seed bundle (generated once,
// before a request's locale is known) — both languages ship in the data, and the
// consuming page picks one at render time via lib/i18n/bilingual.ts#pick().
export interface Bilingual {
  en: string;
  es: string;
}

export type Industry =
  | "Software / Technology Services"
  | "Restaurant Group"
  | "Real Estate"
  | "Manufacturing"
  | "Professional Services"
  | "Sports & Entertainment"
  | "Café & Bakery"
  | "Seafood Restaurant"
  | "Coffee Shop Franchise";

export interface CompanyProfile {
  id: string;
  name: string;
  industry: Industry;
  location: string;
  country: string;
  reportingCurrency: Currency;
  foundedYear: number;
  description: string;
  /** Share of revenue billed in USD vs MXN, 0..1 */
  usdRevenueShare: number;
  /** Share of operating expenses paid in USD vs MXN, 0..1 */
  usdExpenseShare: number;
  headcountTarget: number;
  color: string; // accent hex used across charts/UI for this company
}

export interface MonthlyFinancial {
  companyId: string;
  period: string; // "2021-01"
  revenueUSD: number;
  revenueMXN: number;
  cogsMXN: number;
  payrollMXN: number;
  opexMXN: number; // non-payroll operating expenses, reporting currency equivalent
  cloudSpendMXN: number;
  capexMXN: number;
  cashMXN: number;
  debtMXN: number;
  arMXN: number; // accounts receivable
  apMXN: number; // accounts payable
  fxRateUsedMxnPerUsd: number;
}

export interface Employee {
  id: string;
  companyId: string;
  name: string;
  role: string;
  department: "Engineering" | "Sales" | "Operations" | "Finance" | "Executive" | "Support" | "Kitchen" | "Front of House" | "Production" | "Leasing" | "Players & Coaching";
  location: string;
  monthlySalaryMXN: number;
  startDate: string;
  status: "Active" | "Terminated";
  endDate?: string;
}

export interface Customer {
  id: string;
  companyId: string;
  name: string;
  segment: string;
  country: string;
  currency: Currency;
  annualRevenue: number;
  shareOfRevenue: number; // 0..1
  since: string;
  riskScore: number; // 0-100, higher = riskier concentration
}

export interface Vendor {
  id: string;
  companyId: string;
  name: string;
  category: string;
  country: string;
  currency: Currency;
  monthlySpend: number;
  contractType: "Recurring SaaS" | "Recurring Service" | "One-time" | "Payroll Provider" | "Lease";
}

export interface FXPoint {
  date: string; // YYYY-MM-DD (monthly granularity for history, daily for last 90d)
  rate: number; // MXN per USD
}

export interface DataSourceStatus {
  id: string;
  name: string;
  category: "Bank API" | "FX Provider" | "Payroll" | "Accounting" | "CRM" | "Cloud Billing" | "Tax Authority";
  status: "Connected" | "Delayed" | "Disconnected";
  lastSyncSeconds: number;
  confidence: "High" | "Medium" | "Low";
}

export interface OptimizationOpportunity {
  id: string;
  companyId: string;
  title: string;
  category: string;
  description: string;
  annualImpactMXN: number;
  confidence: number; // 0-100
  difficulty: "Low" | "Medium" | "High";
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  evidence: string[];
}

export interface TaxScenario {
  id: string;
  companyId: string;
  name: string;
  description: string;
  estimatedTaxImpactMXN: number; // negative = savings
  cashImpactMXN: number;
  operationalImpact: string;
  risk: "Low" | "Medium" | "High";
  confidence: number;
}

export interface CompanyBranch {
  id: string;
  companyId: string;
  name: string;
  city: string;
  monthlyRevenueMXN: number;
  momChangePct: number; // signed, e.g. 0.082 = +8.2%
  note?: string;
}

export interface Review {
  id: string;
  companyId: string;
  branchName: string;
  source: "Google" | "TripAdvisor" | "Yelp" | "Facebook";
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string; // YYYY-MM-DD
  text: string;
  ownerResponse?: string;
}

export interface CharitableEvent {
  id: string;
  name: string;
  organization: string;
  cause: string;
  eventType: "Gala Dinner" | "Charity Run" | "Golf Tournament" | "Charity Auction" | "Direct Donation";
  date: string; // YYYY-MM-DD, or "Ongoing" for standing donation programs
  location: string;
  description: string;
  suggestedDonationMXN: number;
  estimatedTaxSavingsMXN: number;
}

export interface LocationScore {
  location: string;
  country: string;
  taxEnvironment: number;
  laborCost: number;
  talentAvailability: number;
  operatingCost: number;
  currencyStability: number;
  regulatoryComplexity: number;
  businessRisk: number;
  overallScore: number;
}

export interface DecisionMemoryEntry {
  id: string;
  companyId: string;
  decision: Bilingual;
  date: string;
  reason: Bilingual;
  expectedOutcome: Bilingual;
  actualOutcome: Bilingual;
  result: "SUCCESS" | "PARTIAL" | "MISSED" | "PENDING";
}

export interface AlertItem {
  id: string;
  companyId: string;
  type: "Financial" | "Operational" | "Tax" | "FX" | "Risk" | "Investment";
  severity: "info" | "warning" | "critical";
  title: string;
  detail: string;
  timestamp: string;
  /** YYYY-MM-DD — when this was detected, or the due date for deadline-style alerts */
  date: string;
  isDeadline: boolean;
  ownerName: string;
  ownerRole: string;
  assignmentReason: string;
}

export interface OpportunityRadarItem {
  id: string;
  title: Bilingual;
  category: Bilingual;
  revenue: number;
  ebitdaMargin: number;
  askingPrice: number;
  aiScore: number;
  reasons: Bilingual[];
  currency: Currency;
}

export type AutomationMode = "AUTO" | "APPROVAL_REQUIRED" | "MANUAL_ONLY";

export interface AutomationPolicy {
  action: string;
  mode: AutomationMode;
}

export interface AttendanceRecord {
  id: string;
  companyId: string;
  employeeId: string;
  employeeName: string;
  role: string;
  branchName: string;
  shiftsScheduled: number;
  absences: number;
  unexcusedAbsences: number;
  tardies: number;
  avgMinutesLate: number;
}

// category/reason are stable English slugs (i18n lookup keys), not display text —
// translated at render time via Dict["workforce"].wasteCategories/wasteReasons.
export interface WasteRecord {
  id: string;
  companyId: string;
  branchName: string;
  categoryKey: string;
  period: string; // YYYY-MM
  wastedMXN: number;
  purchasesMXN: number;
  reasonKey: string;
}

export type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

export interface DailySalesPattern {
  companyId: string;
  dayOfWeek: DayOfWeek;
  indexVsAverage: number; // 1.0 = average day, 1.3 = 30% above average
  avgTicketCount: number;
}

// timeframe/recommendation/rationale are looked up via `key` in
// Dict["workforce"].staffingText (branchName and action are locale-neutral/enum).
export interface StaffingRecommendation {
  id: string;
  companyId: string;
  key: string;
  branchName: string;
  action: "Add staff" | "Reduce staff" | "Maintain";
}

// `name` is the dish's real menu name (kept in Spanish regardless of UI locale, like
// a café menu would); `categoryKey` is a stable English slug translated at render
// time via Dict["workforce"].menuCategories.
export interface MenuItemSales {
  id: string;
  companyId: string;
  name: string;
  categoryKey: string;
  unitsSoldMonthly: number;
  revenueMonthlyMXN: number;
  momChangePct: number; // signed
}

export interface SeedBundle {
  companies: CompanyProfile[];
  financials: MonthlyFinancial[];
  employees: Employee[];
  customers: Customer[];
  vendors: Vendor[];
  fxHistoryMonthly: FXPoint[]; // ~20 years
  fxHistoryDaily: FXPoint[]; // ~120 days
  dataSources: DataSourceStatus[];
  decisionMemory: DecisionMemoryEntry[];
  locationScores: LocationScore[];
  opportunityRadar: OpportunityRadarItem[];
  branches: CompanyBranch[];
  reviews: Review[];
  attendanceRecords: AttendanceRecord[];
  wasteRecords: WasteRecord[];
  dailySalesPatterns: DailySalesPattern[];
  staffingRecommendations: StaffingRecommendation[];
  menuItemSales: MenuItemSales[];
  generatedAt: string;
}
