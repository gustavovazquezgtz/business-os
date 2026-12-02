import type { Locale } from "@/lib/i18n/locale";
import type { DayOfWeek } from "@/domain/types";
import { OWNER_NAME } from "@/data/generators/companies";

export interface Dict {
  app: { title: string; tagline: string; description: string };
  nav: {
    overview: string;
    liveOperations: string;
    workforce: string;
    blueprint: string;
    optimization: string;
    taxIntelligence: string;
    fxIntelligence: string;
    scenarioLab: string;
    decisionCenter: string;
    opportunityRadar: string;
    dealRoom: string;
    alerts: string;
    decisionMemory: string;
    reviews: string;
    properties: string;
    settings: string;
    footer: string;
  };
  topbar: { tour: string; holdingConsolidated: string; selectCompany: string };
  tour: {
    steps: { title: string; body: string }[];
    stepOf: (n: number, total: number) => string;
    skip: string;
    back: string;
    next: string;
    getStarted: string;
    restart: string;
  };
  common: {
    demoFooter: string;
    requiresReview: string;
    viewAll: string;
    confidence: string;
    difficulty: string;
    evidence: string;
    impact: string;
    next: string;
    active: string;
    ongoing: string;
    due: string;
    applyReassignment: string;
    applied: string;
    reset: string;
    updatedAgo: (n: number) => string;
    riskWords: Record<"Low" | "Medium" | "High", string>;
    priorityWords: Record<"LOW" | "MEDIUM" | "HIGH" | "CRITICAL", string>;
  };
  overview: {
    greeting: string;
    cashPosition: string;
    vsLastMonthRevenue: string;
    revenueTtm: string;
    monthOverMonth: string;
    ebitdaMarginTtm: string;
    netUsdExposure: string;
    fxMove90d: string;
    revenueTrend: string;
    monthlyRevenue24: string;
    topOpportunities: string;
    criticalAlerts: string;
    requiringAttention: (n: number) => string;
    noCriticalAlerts: string;
    aiExecutiveBrief: string;
    totalRevenueTtm: string;
    totalEbitdaTtm: string;
    totalCash: string;
    totalDebt: string;
    portfolioCompanies: string;
    clickThrough: string;
    marginSuffix: string;
    companiesConsolidated: (n: number) => string;
  };
  liveOperations: {
    title: string;
    subtitle: (company: string) => string;
    liveSimulated: string;
    usdMxn: string;
    revenueThisMonth: string;
    payrollExposure: string;
    cloudSpendMtd: string;
    outstandingReceivables: string;
    outstandingPayables: string;
    usdExposure: string;
    dataSourceHealth: string;
    everyNumberTraces: string;
    liveActivity: string;
    bankApi: string;
    fxProvider: string;
    cloudBilling: string;
    accounting: string;
    payroll: string;
    eventUsdMxnChanged: string;
    eventPaymentReceived: string;
    eventCloudSpendUpdated: string;
    eventAiMarginOpportunity: string;
  };
  workforce: {
    title: string;
    subtitle: (company: string) => string;
    activeStaff: string;
    absenceRate: string;
    avgMinutesLate: string;
    wasteThisMonth: string;
    pctOfPurchases: (pct: string) => string;
    bestWorstDays: string;
    bestWorstDaysSubtitle: string;
    vsAverage: string;
    staffingRecommendations: string;
    staffingRecommendationsSubtitle: string;
    actionAdd: string;
    actionReduce: string;
    actionMaintain: string;
    attendanceByBranch: string;
    branch: string;
    employeesCol: string;
    absenceRateCol: string;
    tardiesCol: string;
    avgLateCol: string;
    needsAttention: string;
    needsAttentionSubtitle: string;
    wasteByBranch: string;
    wasteByBranchSubtitle: string;
    category: string;
    wasted: string;
    reason: string;
    menuPerformance: string;
    menuPerformanceSubtitle: string;
    bestSellers: string;
    slowMovers: string;
    unitsSold: (n: number) => string;
    groupWide: string;
    days: Record<DayOfWeek, string>;
    wasteCategories: Record<string, string>;
    wasteReasons: Record<string, string>;
    menuCategories: Record<string, string>;
    staffingText: Record<string, { timeframe: string; recommendation: string; rationale: string }>;
    allBranches: string;
    allCategories: string;
    noResults: string;
    /** Template string with {shown} and {total} placeholders — kept as a plain string
     * (not a function) so it can be passed as a prop to the client DataTable component. */
    showingResults: string;
  };
  blueprint: {
    title: string;
    dnaOf: (company: string) => string;
    businessModel: string;
    industry: string;
    location: string;
    founded: string;
    reportingCurrency: string;
    revenueStreams: string;
    byCustomer: string;
    costStructure: string;
    trailing12: string;
    payroll: string;
    cloudInfrastructure: string;
    revenueTtm: string;
    ebitdaTtm: string;
    ebitdaMargin: string;
    employees: string;
    activeCount: (n: number) => string;
    keySuppliers: string;
    currenciesJurisdictions: string;
    usdRevenueShare: string;
    usdExpenseShare: string;
    netUsdExposure: string;
    taxJurisdiction: string;
    taxJurisdictionValue: string;
    assetsLiabilitiesRisks: string;
    assets: string;
    cash: string;
    accountsReceivable: string;
    liabilities: string;
    debt: string;
    accountsPayable: string;
    risks: string;
    fxExposureBadge: string;
    customerConcentrationBadge: string;
    regulatoryBadge: string;
    branches: string;
    branchesSubtitle: string;
  };
  optimization: {
    title: string;
    subtitle: (company: string, count: number, amount: string) => string;
    perYear: string;
  };
  taxIntelligence: {
    title: string;
    subtitle: string;
    disclaimer: string;
    currentPosition: string;
    currentPositionSubtitle: string;
    taxableIncomeEstimate: string;
    estimatedAnnualIsr: string;
    effectiveRate: string;
    ivaCollected: string;
    scenarioAnalysis: string;
    taxImpact: string;
    cashImpact: string;
    charitableGiving: string;
    charitableGivingSubtitle: (cap: string, company: string) => string;
    suggestedDonation: string;
    estimatedTaxSavings: string;
    donationDisclaimer: string;
    globalLocationAnalyzer: string;
    globalLocationAnalyzerSubtitle: string;
    colLocation: string;
    colTaxEnv: string;
    colLaborCost: string;
    colTalent: string;
    colOpCost: string;
    colCurrency: string;
    colScore: string;
    riskLabel: string;
    eventTypes: Record<"Gala Dinner" | "Charity Run" | "Golf Tournament" | "Charity Auction" | "Direct Donation", string>;
  };
  fxIntelligence: {
    title: string;
    subtitle: (company: string) => string;
    currentRate: string;
    mxnPerUsd: string;
    volatility: (years: string) => string;
    stdDev: string;
    highLow: (years: string) => string;
    netUsdExposure: string;
    historicalTrend: string;
    historicalTrendSubtitle: string;
    exposureBreakdown: string;
    trailing12: string;
    usdRevenueShare: string;
    usdExpenseShare: string;
    payrollExposureMxn: string;
    ttmUsdEquivalentRevenue: string;
    quickScenarios: string;
    quickScenariosSubtitle: string;
    pesoWeakensTo: (rate: string) => string;
    pesoStrengthensTo: (rate: string) => string;
    customScenarioNote1: string;
    customScenarioNote2: string;
    whatMovesWithFx: string;
    correlatedLineItems: string;
    revenueTtm: string;
    payrollTtm: string;
    debt: string;
    cloudSpendTtm: string;
    ebitdaMargin: string;
  };
  scenarioLab: {
    title: string;
    subtitle: (company: string) => string;
    variables: string;
    askWhatIf: string;
    sliderFxRate: string;
    sliderRevenue: string;
    sliderCustomers: string;
    sliderPayroll: string;
    sliderHeadcount: string;
    sliderRent: string;
    sliderCloud: string;
    sliderInterest: string;
    sliderInflation: string;
    sliderTax: string;
    sliderDebt: string;
    sliderCapex: string;
    presetFx: string;
    presetRevenueDrop: string;
    presetPayrollUp: string;
    presetHire: string;
    presetLoseCustomer: string;
    presetExpand: string;
    projectedImpact: string;
    recalculating: string;
    vsBaseline: string;
    statRevenue: string;
    statEbitda: string;
    statCash: string;
    statMargin: string;
    revenueChartLabel: string;
    ebitdaChartLabel: string;
    riskAssessment: string;
    riskHigh: string;
    riskMedium: string;
    riskLow: string;
  };
  decisionCenter: {
    title: string;
    subtitle: (company: string) => string;
    why: string;
    evidence: string;
    impact: string;
    nextPrefix: string;
    confidencePrefix: string;
  };
  opportunityRadar: {
    title: string;
    subtitle: string;
    aiScore: string;
    revenue: string;
    ebitdaMargin: string;
    askingPrice: string;
    whyItFits: string;
    demoOpportunity: string;
  };
  dealRoom: {
    title: string;
    subtitle: string;
    uploadDocuments: string;
    uploadSubtitle: string;
    dragHere: string;
    anyFileType: string;
    documentTypesLabel: string;
    aiAnalysis: string;
    waitingForDocuments: string;
    preliminaryResults: string;
    waitingHint: string;
    ingesting: string;
    analyzing: string;
    riskScore: string;
    riskScoreCaption: string;
    redFlags: string;
    missingInformation: string;
    questionsForSeller: string;
    preliminaryValuation: string;
    docTypes: string[];
    redFlagItems: string[];
    missingInfoItems: string[];
    questionItems: string[];
  };
  alerts: {
    title: string;
    subtitle: (company: string, count: number) => string;
    critical: string;
    warning: string;
    info: string;
    types: Record<"Financial" | "Operational" | "Tax" | "FX" | "Risk" | "Investment", string>;
  };
  decisionMemory: {
    title: string;
    subtitle: (company: string) => string;
    expected: string;
    actual: string;
    resultWords: Record<"SUCCESS" | "PARTIAL" | "MISSED" | "PENDING", string>;
  };
  reviews: {
    title: string;
    subtitle: (company: string) => string;
    averageRating: string;
    totalReviews: string;
    positiveReviews: string;
    negativeReviews: string;
    ratingDistribution: string;
    bySource: string;
    byBranch: string;
    recentReviews: string;
    bestReviews: string;
    worstReviews: string;
    ownerResponse: string;
    respondedTo: (pct: number) => string;
  };
  settings: {
    title: string;
    subtitle: string;
    companiesInHolding: string;
    rolesAccess: string;
    rolesAccessSubtitle: string;
    automationPolicy: string;
    automationPolicySubtitle: string;
    connectedDataSources: string;
    modeAuto: string;
    modeApproval: string;
    modeManual: string;
    roles: { role: string; user: string; access: string }[];
    automationActionLabels: Record<string, string>;
  };
  properties: {
    title: string;
    subtitle: string;
    addApartment: string;
    editApartment: string;
    emptyTitle: string;
    emptyBody: string;
    loading: string;
    colApartment: string;
    colAddress: string;
    colStatus: string;
    colRent: string;
    colTenant: string;
    colActions: string;
    occupied: string;
    vacant: string;
    noTenant: string;
    edit: string;
    delete: string;
    confirmDelete: string;
    confirmDeleteBody: string;
    markVacant: string;
    manageLease: string;
    addLease: string;
    editLease: string;
    apartmentSection: string;
    leaseSection: string;
    name: string;
    address: string;
    tenantName: string;
    phone: string;
    email: string;
    leaseStart: string;
    leaseEnd: string;
    monthlyRent: string;
    dueDay: string;
    deposit: string;
    save: string;
    cancel: string;
    totalApartments: string;
    occupiedCount: string;
    vacantCount: string;
    monthlyIncome: string;
    optional: string;
    dueDayValue: (n: number) => string;
    errors: {
      nameRequired: string;
      tenantRequired: string;
      emailInvalid: string;
      startRequired: string;
      endRequired: string;
      endAfterStart: string;
      rentPositive: string;
      dueDayRange: string;
      depositNegative: string;
      dateInvalid: string;
    };
  };
}

const en: Dict = {
  app: {
    title: "Business Intelligence & Optimization OS",
    tagline: "Business Operating System",
    description: "An AI business operating system that observes, understands, simulates, optimizes, and recommends.",
  },
  nav: {
    overview: "Overview",
    liveOperations: "Live Operations",
    workforce: "Staff & Operations",
    blueprint: "Business Blueprint",
    optimization: "Optimization",
    taxIntelligence: "Tax Intelligence",
    fxIntelligence: "FX Intelligence",
    scenarioLab: "Scenario Lab",
    decisionCenter: "Decision Center",
    opportunityRadar: "Opportunity Radar",
    dealRoom: "AI Deal Room",
    alerts: "Alerts",
    decisionMemory: "Decision Memory",
    reviews: "Customer Reviews",
    properties: "Properties",
    settings: "Settings",
    footer: "Demo data — not connected to live systems.",
  },
  topbar: { tour: "Tour", holdingConsolidated: "(Consolidated)", selectCompany: "Select company" },
  tour: {
    steps: [
      {
        title: "Welcome to your Business Operating System",
        body: "This is a digital brain for your company — it observes, understands, simulates, optimizes, recommends, and eventually acts, all on top of the systems you already use.",
      },
      {
        title: "Meet your Business Blueprint",
        body: "A living map of your business's DNA — revenue streams, cost structure, people, customers, suppliers, currencies, and risk, all in one place.",
      },
      {
        title: "Live Operations",
        body: "See what's happening in your business right now — cash, revenue, FX exposure, and data freshness, refreshed continuously.",
      },
      {
        title: "Optimization Engine",
        body: "Find opportunities to reduce costs and improve margins, ranked by impact, confidence, and difficulty.",
      },
      {
        title: "Tax Intelligence",
        body: "Explore legal tax-planning scenarios based on your business — always paired with evidence and a reminder to consult a qualified professional.",
      },
      {
        title: "Scenario Lab",
        body: "Ask 'what happens if...' — move the sliders on FX, revenue, payroll, and more to see the impact before it happens.",
      },
      {
        title: "AI Decision Center",
        body: "Your most important decisions, prioritized — each with the evidence, impact, risk, and next step behind it.",
      },
      {
        title: "Opportunity Radar",
        body: "Discover potential investments and acquisition targets, scored by fit with your existing business.",
      },
    ],
    stepOf: (n, total) => `Step ${n} of ${total}`,
    skip: "Skip tour",
    back: "Back",
    next: "Next",
    getStarted: "Get started",
    restart: "Restart tour",
  },
  common: {
    demoFooter: "Demo data — not connected to live systems.",
    requiresReview: "Requires review by a qualified tax professional.",
    viewAll: "View all",
    confidence: "Confidence",
    difficulty: "Difficulty",
    evidence: "Evidence",
    impact: "Impact",
    next: "Next",
    active: "Active",
    ongoing: "Ongoing",
    due: "Due",
    applyReassignment: "Apply reassignment",
    applied: "Applied",
    reset: "Reset",
    updatedAgo: (n) => `Updated ${n}s ago`,
    riskWords: { Low: "Low", Medium: "Medium", High: "High" },
    priorityWords: { LOW: "LOW", MEDIUM: "MEDIUM", HIGH: "HIGH", CRITICAL: "CRITICAL" },
  },
  overview: {
    greeting: "Good morning,",
    cashPosition: "Cash Position",
    vsLastMonthRevenue: "vs. last month revenue",
    revenueTtm: "Revenue (TTM)",
    monthOverMonth: "month-over-month",
    ebitdaMarginTtm: "EBITDA Margin (TTM)",
    netUsdExposure: "Net USD Exposure",
    fxMove90d: "FX move, 90d",
    revenueTrend: "Revenue Trend",
    monthlyRevenue24: "Monthly revenue, last 24 months (MXN)",
    topOpportunities: "Top Opportunities",
    criticalAlerts: "Critical Alerts",
    requiringAttention: (n) => `${n} requiring attention`,
    noCriticalAlerts: "No critical alerts right now. Business is tracking to plan.",
    aiExecutiveBrief: "AI Executive Brief",
    totalRevenueTtm: "Total Revenue (TTM)",
    totalEbitdaTtm: "Total EBITDA (TTM)",
    totalCash: "Total Cash",
    totalDebt: "Total Debt",
    portfolioCompanies: "Portfolio Companies",
    clickThrough: "Click through to any company for full detail",
    marginSuffix: "margin",
    companiesConsolidated: (n) => `${n} companies consolidated`,
  },
  liveOperations: {
    title: "Live Operations",
    subtitle: (c) => `${c} · real-time simulated view`,
    liveSimulated: "LIVE — simulated",
    usdMxn: "USD/MXN",
    revenueThisMonth: "Revenue This Month",
    payrollExposure: "Payroll Exposure",
    cloudSpendMtd: "Cloud Spend (MTD)",
    outstandingReceivables: "Outstanding Receivables",
    outstandingPayables: "Outstanding Payables",
    usdExposure: "USD Exposure",
    dataSourceHealth: "Data Source Health",
    everyNumberTraces: "Every number above traces back to one of these feeds",
    liveActivity: "Live Activity",
    bankApi: "Bank API",
    fxProvider: "FX Provider",
    cloudBilling: "Cloud Billing",
    accounting: "Accounting",
    payroll: "Payroll",
    eventUsdMxnChanged: "USD/MXN changed",
    eventPaymentReceived: "Payment received",
    eventCloudSpendUpdated: "Cloud spend updated",
    eventAiMarginOpportunity: "AI detected margin opportunity",
  },
  workforce: {
    title: "Staff & Operations",
    subtitle: (c) => `${c} · Attendance, waste, sales patterns, and staffing recommendations`,
    activeStaff: "Active Staff",
    absenceRate: "Absence Rate",
    avgMinutesLate: "Avg. Minutes Late",
    wasteThisMonth: "Waste This Month",
    pctOfPurchases: (pct) => `${pct} of purchases`,
    bestWorstDays: "Best & Worst Sales Days",
    bestWorstDaysSubtitle: "Ticket volume index vs. the weekly average, all branches combined",
    vsAverage: "vs. average",
    staffingRecommendations: "Staffing Recommendations",
    staffingRecommendationsSubtitle: "AI-suggested schedule adjustments by branch and day",
    actionAdd: "Add staff",
    actionReduce: "Reduce staff",
    actionMaintain: "Maintain",
    attendanceByBranch: "Attendance by Branch",
    branch: "Branch",
    employeesCol: "Staff",
    absenceRateCol: "Absence Rate",
    tardiesCol: "Tardies",
    avgLateCol: "Avg. Late",
    needsAttention: "Needs Attention",
    needsAttentionSubtitle: "Employees with the most absences and tardies this month",
    wasteByBranch: "Waste (Mermas) by Branch",
    wasteByBranchSubtitle: "Trailing month, by category",
    category: "Category",
    wasted: "Wasted",
    reason: "Primary Reason",
    menuPerformance: "Menu Performance",
    menuPerformanceSubtitle: "Best sellers and slow movers, group-wide, this month",
    bestSellers: "Best Sellers",
    slowMovers: "Slow Movers",
    unitsSold: (n) => `${n.toLocaleString()} sold`,
    groupWide: "Group-wide",
    days: {
      Monday: "Monday",
      Tuesday: "Tuesday",
      Wednesday: "Wednesday",
      Thursday: "Thursday",
      Friday: "Friday",
      Saturday: "Saturday",
      Sunday: "Sunday",
    },
    wasteCategories: {
      "coffee-beans": "Coffee Beans",
      bakery: "Bakery",
      "dairy-perishables": "Dairy & Perishables",
      produce: "Produce",
    },
    wasteReasons: {
      "grind-excess": "Excess grind left over at shift close",
      "scale-adjustment": "Grinder scale calibration adjustment",
      "unsold-daily-batch": "Daily batch not sold through",
      "stale-bread": "Previous day's bread past date",
      "expired-before-rotation": "Milk expired before rotation",
      "fridge-outage": "Brief refrigeration failure",
      "natural-ripening-loss": "Natural ripening loss",
      "prep-trim-waste": "Prep trim and discard",
    },
    menuCategories: {
      breakfast: "Breakfast",
      "hot-drinks": "Hot Drinks",
      "cold-drinks-juices": "Cold Drinks & Juices",
      bakery: "Bakery",
      mains: "Mains",
      desserts: "Desserts",
      "kids-menu": "Kids Menu",
    },
    staffingText: {
      "flagship-weekend": {
        timeframe: "Saturday & Sunday, 8am-1pm",
        recommendation: "Add one extra barista and one extra server for the weekend brunch window.",
        rationale: "Weekend ticket volume runs 30-38% above the weekly average and this is the highest-traffic location in the group.",
      },
      "marina-weekend-early": {
        timeframe: "Saturday & Sunday, 7am-11am",
        recommendation: "Add one extra server for the early sportfishing/marina crowd.",
        rationale: "Charter and tournament guests concentrate in the early morning window before boats leave the dock.",
      },
      "centenario-midweek": {
        timeframe: "Tuesday & Wednesday, all day",
        recommendation: "Trim one front-of-house shift on the two slowest weekdays until foot traffic recovers.",
        rationale: "Revenue is down 6.5% month-over-month at this branch and midweek ticket counts are the lowest in the group.",
      },
      "loreto-maintain": {
        timeframe: "Monday & Tuesday",
        recommendation: "Keep current staffing — smaller branch already runs a lean midweek schedule.",
        rationale: "Headcount here is already near the minimum viable for safe kitchen and floor coverage.",
      },
      "pescadero-weekend": {
        timeframe: "Saturday & Sunday",
        recommendation: "Add one kitchen shift on weekends as the newest branch continues to ramp.",
        rationale: "Revenue is up 19.5% month-over-month, the fastest-growing branch in the group — current staffing was sized for a slower opening period.",
      },
      "groupwide-tuesday": {
        timeframe: "Tuesday",
        recommendation: "Consider one fewer front-of-house shift group-wide on Tuesdays.",
        rationale: "Tuesday is the lowest-ticket day across all 9 branches, averaging 26% below the weekly mean.",
      },
    },
    allBranches: "All branches",
    allCategories: "All categories",
    noResults: "No results for this filter.",
    showingResults: "Showing {shown} of {total}",
  },
  blueprint: {
    title: "Business Blueprint",
    dnaOf: (c) => `The DNA of ${c}`,
    businessModel: "Business Model",
    industry: "Industry",
    location: "Location",
    founded: "Founded",
    reportingCurrency: "Reporting Currency",
    revenueStreams: "Revenue Streams",
    byCustomer: "By customer",
    costStructure: "Cost Structure",
    trailing12: "Trailing 12 months",
    payroll: "Payroll",
    cloudInfrastructure: "Cloud Infrastructure",
    revenueTtm: "Revenue (TTM)",
    ebitdaTtm: "EBITDA (TTM)",
    ebitdaMargin: "EBITDA Margin",
    employees: "Employees",
    activeCount: (n) => `${n} active`,
    keySuppliers: "Key Suppliers",
    currenciesJurisdictions: "Currencies & Tax Jurisdictions",
    usdRevenueShare: "USD Revenue Share",
    usdExpenseShare: "USD Expense Share",
    netUsdExposure: "Net USD Exposure",
    taxJurisdiction: "Tax Jurisdiction",
    taxJurisdictionValue: "Mexico — ISR / IVA",
    assetsLiabilitiesRisks: "Assets, Liabilities & Risks",
    assets: "Assets",
    cash: "Cash",
    accountsReceivable: "Accounts Receivable",
    liabilities: "Liabilities",
    debt: "Debt",
    accountsPayable: "Accounts Payable",
    risks: "Risks",
    fxExposureBadge: "FX Exposure",
    customerConcentrationBadge: "Customer Concentration",
    regulatoryBadge: "Regulatory",
    branches: "Branches",
    branchesSubtitle: "Illustrative per-location revenue — demo data",
  },
  optimization: {
    title: "Optimization Center",
    subtitle: (c, count, amount) => `${c} · ${count} opportunities identified, ${amount}/year total potential impact`,
    perYear: "per year",
  },
  taxIntelligence: {
    title: "Tax Intelligence",
    subtitle: "Tax planning & scenario analysis",
    disclaimer:
      "This module supports tax planning and scenario analysis only. It is not tax, legal, or accounting advice, and does not constitute a recommendation to take any action. Every scenario requires review by a qualified tax professional.",
    currentPosition: "Current Estimated Tax Position",
    currentPositionSubtitle: "Simplified Mexico ISR / IVA model based on trailing 12 months",
    taxableIncomeEstimate: "Taxable Income Estimate",
    estimatedAnnualIsr: "Estimated Annual ISR",
    effectiveRate: "Effective Rate",
    ivaCollected: "IVA Collected (est.)",
    scenarioAnalysis: "Scenario Analysis",
    taxImpact: "Tax impact",
    cashImpact: "Cash impact",
    charitableGiving: "Charitable Giving",
    charitableGivingSubtitle: (cap, c) =>
      `Donations to a SAT-authorized nonprofit are deductible up to 7% of last year's taxable profit (~${cap} for ${c}) — example events below`,
    suggestedDonation: "Suggested donation",
    estimatedTaxSavings: "Estimated tax savings",
    donationDisclaimer:
      "Requires an official CFDI donation receipt from a SAT-registered donataria autorizada — confirm registration status and deductibility with a qualified tax professional before donating.",
    globalLocationAnalyzer: "Expansion Location Analyzer",
    globalLocationAnalyzerSubtitle: "Prospective Mexican markets for the next branch — illustrative comparison, demo data",
    colLocation: "Location",
    colTaxEnv: "Tax Env.",
    colLaborCost: "Labor Cost",
    colTalent: "Talent",
    colOpCost: "Op. Cost",
    colCurrency: "Tourist Demand",
    colScore: "Score",
    riskLabel: "risk",
    eventTypes: {
      "Gala Dinner": "Gala Dinner",
      "Charity Run": "Charity Run",
      "Golf Tournament": "Golf Tournament",
      "Charity Auction": "Charity Auction",
      "Direct Donation": "Direct Donation",
    },
  },
  fxIntelligence: {
    title: "FX Intelligence",
    subtitle: (c) => `${c} · How USD/MXN affects the business`,
    currentRate: "Current Rate",
    mxnPerUsd: "MXN per USD",
    volatility: (y) => `${y} Volatility`,
    stdDev: "std. dev.",
    highLow: (y) => `${y} High / Low`,
    netUsdExposure: "Net USD Exposure",
    historicalTrend: "USD/MXN Historical Trend",
    historicalTrendSubtitle: "Simulated long-run trend for demo purposes",
    exposureBreakdown: "Exposure Breakdown",
    trailing12: "Trailing 12 months",
    usdRevenueShare: "USD Revenue Share",
    usdExpenseShare: "USD Expense Share",
    payrollExposureMxn: "Payroll Exposure (MXN-denominated)",
    ttmUsdEquivalentRevenue: "TTM USD-Equivalent Revenue",
    quickScenarios: "Quick FX Scenarios",
    quickScenariosSubtitle: "±10% move from current rate",
    pesoWeakensTo: (r) => `Peso weakens to ${r}`,
    pesoStrengthensTo: (r) => `Peso strengthens to ${r}`,
    customScenarioNote1: "For a fully custom scenario — including revenue, payroll, and margin impact — open the",
    customScenarioNote2: "Scenario Lab",
    whatMovesWithFx: "What Moves With FX",
    correlatedLineItems: "Correlated line items",
    revenueTtm: "Revenue (TTM)",
    payrollTtm: "Payroll (TTM)",
    debt: "Debt",
    cloudSpendTtm: "Cloud Spend (TTM)",
    ebitdaMargin: "EBITDA Margin",
  },
  scenarioLab: {
    title: "Scenario Lab",
    subtitle: (c) => `${c} · Move the variables, see the impact instantly`,
    variables: "Variables",
    askWhatIf: "Ask 'what happens if...'",
    sliderFxRate: "USD/MXN rate",
    sliderRevenue: "Revenue",
    sliderCustomers: "Customer count",
    sliderPayroll: "Payroll",
    sliderHeadcount: "Headcount change",
    sliderRent: "Rent / facilities",
    sliderCloud: "Cloud costs",
    sliderInterest: "Interest rate",
    sliderInflation: "Inflation",
    sliderTax: "Tax rate",
    sliderDebt: "New debt / (repayment)",
    sliderCapex: "Additional CAPEX",
    presetFx: "USD/MXN reaches 21.50",
    presetRevenueDrop: "Revenue drops 10%",
    presetPayrollUp: "Payroll increases 8%",
    presetHire: "Hire 15 developers",
    presetLoseCustomer: "Lose largest customer",
    presetExpand: "Expand into Colombia",
    projectedImpact: "Projected Impact",
    recalculating: "Recalculating...",
    vsBaseline: "vs. current trailing-12-month baseline",
    statRevenue: "Revenue",
    statEbitda: "EBITDA",
    statCash: "Cash",
    statMargin: "Margin",
    revenueChartLabel: "Revenue (TTM, MXN)",
    ebitdaChartLabel: "EBITDA (TTM, MXN)",
    riskAssessment: "Risk Assessment",
    riskHigh: "Elevated risk — this combination materially weakens margin and/or cash position.",
    riskMedium: "Moderate risk — worth monitoring, not immediately alarming.",
    riskLow: "Low risk — the business absorbs this scenario comfortably.",
  },
  decisionCenter: {
    title: "Decision Center",
    subtitle: (c) => `${c} · What should I pay attention to today?`,
    why: "Why",
    evidence: "Evidence",
    impact: "Impact",
    nextPrefix: "Next:",
    confidencePrefix: "Confidence:",
  },
  opportunityRadar: {
    title: "Opportunity Radar",
    subtitle: "Investment & acquisition targets, scored for fit — demo data",
    aiScore: "AI Score",
    revenue: "Revenue",
    ebitdaMargin: "EBITDA Margin",
    askingPrice: "Asking Price",
    whyItFits: "Why it fits",
    demoOpportunity: "Demo opportunity",
  },
  dealRoom: {
    title: "AI Deal Room",
    subtitle: "Upload diligence documents for a preliminary AI-assisted review",
    uploadDocuments: "Upload Documents",
    uploadSubtitle: "Simulated — files are not stored or transmitted",
    dragHere: "Drag files here or click to browse",
    anyFileType: "Any file type — this is a UI simulation",
    documentTypesLabel: "Document types this deal room understands",
    aiAnalysis: "AI Analysis",
    waitingForDocuments: "Waiting for documents",
    preliminaryResults: "Preliminary results",
    waitingHint: "Upload documents to generate a preliminary risk assessment.",
    ingesting: "Ingesting documents...",
    analyzing: "Extracting, classifying, and cross-checking...",
    riskScore: "Risk Score",
    riskScoreCaption: "Moderate — proceed with focused diligence",
    redFlags: "Red Flags",
    missingInformation: "Missing Information",
    questionsForSeller: "Questions for Seller",
    preliminaryValuation: "Preliminary valuation range",
    docTypes: ["Financial statements", "Bank statements", "Tax documents", "Contracts", "Payroll", "Customer lists", "Vendor lists", "Legal documents"],
    redFlagItems: [
      "Revenue concentration: top 2 customers represent 51% of billings",
      "Two commercial leases expire within 18 months with no renewal terms on file",
      "Payroll register does not reconcile with bank statements for 2 of the last 12 months",
    ],
    missingInfoItems: ["Signed customer contracts for accounts representing 30%+ of revenue", "Most recent tax filing confirmation (SAT acuse)"],
    questionItems: ["What is driving the payroll/bank statement discrepancy?", "Are lease renewal negotiations underway for the two expiring locations?"],
  },
  alerts: {
    title: "Alert Center",
    subtitle: (c, n) => `${c} · ${n} active alerts`,
    critical: "critical",
    warning: "warning",
    info: "info",
    types: {
      Financial: "Financial",
      Operational: "Operational",
      Tax: "Tax",
      FX: "FX",
      Risk: "Risk",
      Investment: "Investment",
    },
  },
  decisionMemory: {
    title: "Decision Memory",
    subtitle: (c) => `${c} · What we decided, why, and what actually happened`,
    expected: "Expected",
    actual: "Actual",
    resultWords: { SUCCESS: "SUCCESS", PARTIAL: "PARTIAL", MISSED: "MISSED", PENDING: "PENDING" },
  },
  reviews: {
    title: "Customer Reviews",
    subtitle: (c) => `${c} · What customers are saying across Google, TripAdvisor, Yelp, and Facebook`,
    averageRating: "Average Rating",
    totalReviews: "Total Reviews",
    positiveReviews: "Positive (4-5★)",
    negativeReviews: "Negative (1-2★)",
    ratingDistribution: "Rating Distribution",
    bySource: "By Source",
    byBranch: "By Branch",
    recentReviews: "Most Recent",
    bestReviews: "Top Reviews",
    worstReviews: "Needs Attention",
    ownerResponse: "Owner Response",
    respondedTo: (pct) => `${pct}% of reviews have an owner response`,
  },
  settings: {
    title: "Settings",
    subtitle: "Access, automation, and data sources",
    companiesInHolding: "Companies in this Holding",
    rolesAccess: "Roles & Access",
    rolesAccessSubtitle: "Role-based access control — demo configuration",
    automationPolicy: "Automation Policy",
    automationPolicySubtitle: "Recommend → request approval → execute, at your pace",
    connectedDataSources: "Connected Data Sources",
    modeAuto: "Auto",
    modeApproval: "Approval Required",
    modeManual: "Manual Only",
    roles: [
      { role: "Owner", user: OWNER_NAME, access: "Full access to all companies, financials, and automation controls." },
      { role: "Executive", user: "Elena Marquez", access: "Full visibility across companies; cannot change automation policy." },
      { role: "Finance", user: "Ricardo Solis", access: "Full financial detail for assigned companies only." },
      { role: "Advisor", user: "External — Deloitte", access: "Read-only access to Tax Intelligence and Decision Memory." },
      { role: "Viewer", user: "Board Observer", access: "Overview and Live Operations only, no underlying detail." },
    ],
    automationActionLabels: {
      "Convert currency (FX hedge execution)": "Convert currency (FX hedge execution)",
      "Pay payroll": "Pay payroll",
      "Send low cash-balance alert": "Send low cash-balance alert",
      "Renegotiate vendor contract": "Renegotiate vendor contract",
      "Post AI-generated tax scenario for review": "Post AI-generated tax scenario for review",
      "Move idle cash to short-duration treasury": "Move idle cash to short-duration treasury",
    },
  },
  properties: {
    title: "Properties",
    subtitle: "Your rented apartments, tenants and leases",
    addApartment: "Add apartment",
    editApartment: "Edit apartment",
    emptyTitle: "No apartments yet",
    emptyBody: "Add your first apartment to start tracking tenants and leases. Data is saved only in this browser.",
    loading: "Loading…",
    colApartment: "Apartment",
    colAddress: "Address",
    colStatus: "Status",
    colRent: "Monthly rent",
    colTenant: "Tenant",
    colActions: "Actions",
    occupied: "Occupied",
    vacant: "Vacant",
    noTenant: "—",
    edit: "Edit",
    delete: "Delete",
    confirmDelete: "Delete apartment",
    confirmDeleteBody: "This removes the apartment and its lease. This cannot be undone.",
    markVacant: "Mark vacant",
    manageLease: "Manage lease",
    addLease: "Add tenant & lease",
    editLease: "Edit tenant & lease",
    apartmentSection: "Apartment",
    leaseSection: "Tenant & lease",
    name: "Name / unit",
    address: "Address",
    tenantName: "Tenant name",
    phone: "Phone",
    email: "Email",
    leaseStart: "Lease start",
    leaseEnd: "Lease end",
    monthlyRent: "Monthly rent (MXN)",
    dueDay: "Due day of month",
    deposit: "Deposit (MXN)",
    save: "Save",
    cancel: "Cancel",
    totalApartments: "Apartments",
    occupiedCount: "Occupied",
    vacantCount: "Vacant",
    monthlyIncome: "Monthly rent roll",
    optional: "optional",
    dueDayValue: (n) => `Day ${n}`,
    errors: {
      nameRequired: "Name is required.",
      tenantRequired: "Tenant name is required.",
      emailInvalid: "Enter a valid email.",
      startRequired: "Lease start is required.",
      endRequired: "Lease end is required.",
      endAfterStart: "Lease end must be after lease start.",
      rentPositive: "Rent must be a whole number greater than 0.",
      dueDayRange: "Due day must be a whole number from 1 to 31.",
      depositNegative: "Deposit must be a whole number of 0 or more.",
      dateInvalid: "Enter a valid date.",
    },
  },
};

const es: Dict = {
  app: {
    title: "Business Intelligence & Optimization OS",
    tagline: "Sistema Operativo de Negocio",
    description: "Un sistema operativo de IA para negocios que observa, entiende, simula, optimiza y recomienda.",
  },
  nav: {
    overview: "Resumen",
    liveOperations: "Operación en Vivo",
    workforce: "Personal y Operación",
    blueprint: "Modelo de Negocio",
    optimization: "Optimización",
    taxIntelligence: "Inteligencia Fiscal",
    fxIntelligence: "Inteligencia Cambiaria",
    scenarioLab: "Laboratorio de Escenarios",
    decisionCenter: "Centro de Decisiones",
    opportunityRadar: "Radar de Oportunidades",
    dealRoom: "Sala de Trato IA",
    alerts: "Alertas",
    decisionMemory: "Memoria de Decisiones",
    reviews: "Reseñas de Clientes",
    properties: "Propiedades",
    settings: "Configuración",
    footer: "Datos de demostración — no conectado a sistemas en vivo.",
  },
  topbar: { tour: "Recorrido", holdingConsolidated: "(Consolidado)", selectCompany: "Selecciona una empresa" },
  tour: {
    steps: [
      {
        title: "Bienvenido a tu Sistema Operativo de Negocio",
        body: "Este es un cerebro digital para tu empresa — observa, entiende, simula, optimiza, recomienda y eventualmente actúa, todo sobre los sistemas que ya usas.",
      },
      {
        title: "Conoce tu Modelo de Negocio",
        body: "Un mapa vivo del ADN de tu empresa — fuentes de ingreso, estructura de costos, personas, clientes, proveedores, monedas y riesgo, todo en un solo lugar.",
      },
      {
        title: "Operación en Vivo",
        body: "Ve lo que está pasando en tu empresa en este momento — caja, ingresos, exposición cambiaria y qué tan frescos están los datos, actualizado continuamente.",
      },
      {
        title: "Motor de Optimización",
        body: "Encuentra oportunidades para reducir costos y mejorar márgenes, priorizadas por impacto, confianza y dificultad.",
      },
      {
        title: "Inteligencia Fiscal",
        body: "Explora escenarios legales de planeación fiscal basados en tu negocio — siempre con evidencia y un recordatorio de consultar a un profesional calificado.",
      },
      {
        title: "Laboratorio de Escenarios",
        body: "Pregunta 'qué pasaría si...' — mueve los controles de tipo de cambio, ingresos, nómina y más para ver el impacto antes de que ocurra.",
      },
      {
        title: "Centro de Decisiones IA",
        body: "Tus decisiones más importantes, priorizadas — cada una con la evidencia, el impacto, el riesgo y el siguiente paso detrás.",
      },
      {
        title: "Radar de Oportunidades",
        body: "Descubre posibles inversiones y objetivos de adquisición, calificados por qué tan bien encajan con tu negocio actual.",
      },
    ],
    stepOf: (n, total) => `Paso ${n} de ${total}`,
    skip: "Omitir recorrido",
    back: "Atrás",
    next: "Siguiente",
    getStarted: "Comenzar",
    restart: "Reiniciar recorrido",
  },
  common: {
    demoFooter: "Datos de demostración — no conectado a sistemas en vivo.",
    requiresReview: "Requiere revisión de un profesional fiscal calificado.",
    viewAll: "Ver todo",
    confidence: "Confianza",
    difficulty: "Dificultad",
    evidence: "Evidencia",
    impact: "Impacto",
    next: "Siguiente",
    active: "Activo",
    ongoing: "Continuo",
    due: "Vence",
    applyReassignment: "Aplicar reasignación",
    applied: "Aplicado",
    reset: "Restablecer",
    updatedAgo: (n) => `Actualizado hace ${n}s`,
    riskWords: { Low: "Bajo", Medium: "Medio", High: "Alto" },
    priorityWords: { LOW: "BAJA", MEDIUM: "MEDIA", HIGH: "ALTA", CRITICAL: "CRÍTICA" },
  },
  overview: {
    greeting: "Buenos días,",
    cashPosition: "Posición de Caja",
    vsLastMonthRevenue: "vs. ingresos del mes anterior",
    revenueTtm: "Ingresos (12M)",
    monthOverMonth: "mes contra mes",
    ebitdaMarginTtm: "Margen EBITDA (12M)",
    netUsdExposure: "Exposición Neta a USD",
    fxMove90d: "movimiento FX, 90d",
    revenueTrend: "Tendencia de Ingresos",
    monthlyRevenue24: "Ingresos mensuales, últimos 24 meses (MXN)",
    topOpportunities: "Principales Oportunidades",
    criticalAlerts: "Alertas Críticas",
    requiringAttention: (n) => `${n} requieren atención`,
    noCriticalAlerts: "No hay alertas críticas por ahora. El negocio va según lo planeado.",
    aiExecutiveBrief: "Resumen Ejecutivo IA",
    totalRevenueTtm: "Ingresos Totales (12M)",
    totalEbitdaTtm: "EBITDA Total (12M)",
    totalCash: "Caja Total",
    totalDebt: "Deuda Total",
    portfolioCompanies: "Empresas del Portafolio",
    clickThrough: "Entra a cualquier empresa para ver el detalle completo",
    marginSuffix: "margen",
    companiesConsolidated: (n) => `${n} empresas consolidadas`,
  },
  liveOperations: {
    title: "Operación en Vivo",
    subtitle: (c) => `${c} · vista simulada en tiempo real`,
    liveSimulated: "EN VIVO — simulado",
    usdMxn: "USD/MXN",
    revenueThisMonth: "Ingresos Este Mes",
    payrollExposure: "Exposición de Nómina",
    cloudSpendMtd: "Gasto en Nube (mes)",
    outstandingReceivables: "Cuentas por Cobrar",
    outstandingPayables: "Cuentas por Pagar",
    usdExposure: "Exposición a USD",
    dataSourceHealth: "Estado de las Fuentes de Datos",
    everyNumberTraces: "Cada número de arriba proviene de una de estas fuentes",
    liveActivity: "Actividad en Vivo",
    bankApi: "API Bancaria",
    fxProvider: "Proveedor de Tipo de Cambio",
    cloudBilling: "Facturación en la Nube",
    accounting: "Contabilidad",
    payroll: "Nómina",
    eventUsdMxnChanged: "El tipo de cambio USD/MXN cambió",
    eventPaymentReceived: "Pago recibido",
    eventCloudSpendUpdated: "Gasto en nube actualizado",
    eventAiMarginOpportunity: "La IA detectó una oportunidad de margen",
  },
  workforce: {
    title: "Personal y Operación",
    subtitle: (c) => `${c} · Asistencia, mermas, patrones de venta y recomendaciones de personal`,
    activeStaff: "Personal Activo",
    absenceRate: "Tasa de Inasistencia",
    avgMinutesLate: "Min. Promedio de Retraso",
    wasteThisMonth: "Merma Este Mes",
    pctOfPurchases: (pct) => `${pct} de las compras`,
    bestWorstDays: "Mejores y Peores Días de Venta",
    bestWorstDaysSubtitle: "Índice de volumen de tickets vs. el promedio semanal, todas las sucursales",
    vsAverage: "vs. promedio",
    staffingRecommendations: "Recomendaciones de Personal",
    staffingRecommendationsSubtitle: "Ajustes de horario sugeridos por IA, por sucursal y día",
    actionAdd: "Agregar personal",
    actionReduce: "Reducir personal",
    actionMaintain: "Mantener",
    attendanceByBranch: "Asistencia por Sucursal",
    branch: "Sucursal",
    employeesCol: "Personal",
    absenceRateCol: "Tasa de Inasistencia",
    tardiesCol: "Retrasos",
    avgLateCol: "Retraso Prom.",
    needsAttention: "Requiere Atención",
    needsAttentionSubtitle: "Empleados con más inasistencias y retrasos este mes",
    wasteByBranch: "Mermas por Sucursal",
    wasteByBranchSubtitle: "Mes anterior, por categoría",
    category: "Categoría",
    wasted: "Merma",
    reason: "Razón Principal",
    menuPerformance: "Desempeño del Menú",
    menuPerformanceSubtitle: "Más vendidos y menos vendidos, todas las sucursales, este mes",
    bestSellers: "Más Vendidos",
    slowMovers: "Menos Vendidos",
    unitsSold: (n) => `${n.toLocaleString()} vendidos`,
    groupWide: "Todas las sucursales",
    days: {
      Monday: "Lunes",
      Tuesday: "Martes",
      Wednesday: "Miércoles",
      Thursday: "Jueves",
      Friday: "Viernes",
      Saturday: "Sábado",
      Sunday: "Domingo",
    },
    wasteCategories: {
      "coffee-beans": "Café en Grano",
      bakery: "Panadería",
      "dairy-perishables": "Lácteos y Perecederos",
      produce: "Frutas y Verduras",
    },
    wasteReasons: {
      "grind-excess": "Molienda excedente al cierre de turno",
      "scale-adjustment": "Ajuste de báscula del molino",
      "unsold-daily-batch": "Producción diaria no vendida",
      "stale-bread": "Pan del día anterior fuera de fecha",
      "expired-before-rotation": "Leche vencida antes de rotación",
      "fridge-outage": "Falla de refrigeración breve",
      "natural-ripening-loss": "Merma natural de maduración",
      "prep-trim-waste": "Recorte y descarte de preparación",
    },
    menuCategories: {
      breakfast: "Desayunos",
      "hot-drinks": "Bebidas Calientes",
      "cold-drinks-juices": "Bebidas Frías y Jugos",
      bakery: "Panadería",
      mains: "Comida",
      desserts: "Postres",
      "kids-menu": "Menú Infantil",
    },
    staffingText: {
      "flagship-weekend": {
        timeframe: "Sábado y domingo, 8am-1pm",
        recommendation: "Agregar un barista y un mesero extra para el horario de brunch de fin de semana.",
        rationale: "El volumen de tickets de fin de semana es 30-38% superior al promedio semanal y esta es la sucursal con más tráfico del grupo.",
      },
      "marina-weekend-early": {
        timeframe: "Sábado y domingo, 7am-11am",
        recommendation: "Agregar un mesero extra para el público de pesca deportiva y la marina en el horario temprano.",
        rationale: "Los huéspedes de charters y torneos se concentran en la mañana temprano, antes de que zarpen los botes.",
      },
      "centenario-midweek": {
        timeframe: "Martes y miércoles, todo el día",
        recommendation: "Reducir un turno de piso en los dos días entre semana más lentos hasta que se recupere el tráfico.",
        rationale: "Los ingresos de esta sucursal bajaron 6.5% mensual y el número de tickets entre semana es el más bajo del grupo.",
      },
      "loreto-maintain": {
        timeframe: "Lunes y martes",
        recommendation: "Mantener el personal actual — esta sucursal más pequeña ya opera con un horario ajustado entre semana.",
        rationale: "El personal aquí ya está cerca del mínimo viable para una cobertura segura de cocina y piso.",
      },
      "pescadero-weekend": {
        timeframe: "Sábado y domingo",
        recommendation: "Agregar un turno de cocina los fines de semana mientras la sucursal más nueva sigue creciendo.",
        rationale: "Los ingresos subieron 19.5% mensual, la sucursal de más rápido crecimiento del grupo — el personal actual se calculó para un periodo de apertura más lento.",
      },
      "groupwide-tuesday": {
        timeframe: "Martes",
        recommendation: "Considerar un turno menos de piso en todas las sucursales los martes.",
        rationale: "El martes es el día con menos tickets en las 9 sucursales, en promedio 26% por debajo de la media semanal.",
      },
    },
    allBranches: "Todas las sucursales",
    allCategories: "Todas las categorías",
    noResults: "No hay resultados para este filtro.",
    showingResults: "Mostrando {shown} de {total}",
  },
  blueprint: {
    title: "Modelo de Negocio",
    dnaOf: (c) => `El ADN de ${c}`,
    businessModel: "Modelo de Negocio",
    industry: "Industria",
    location: "Ubicación",
    founded: "Fundada",
    reportingCurrency: "Moneda de Reporte",
    revenueStreams: "Fuentes de Ingreso",
    byCustomer: "Por cliente",
    costStructure: "Estructura de Costos",
    trailing12: "Últimos 12 meses",
    payroll: "Nómina",
    cloudInfrastructure: "Infraestructura en la Nube",
    revenueTtm: "Ingresos (12M)",
    ebitdaTtm: "EBITDA (12M)",
    ebitdaMargin: "Margen EBITDA",
    employees: "Empleados",
    activeCount: (n) => `${n} activos`,
    keySuppliers: "Proveedores Clave",
    currenciesJurisdictions: "Monedas y Jurisdicciones Fiscales",
    usdRevenueShare: "Participación de Ingresos en USD",
    usdExpenseShare: "Participación de Gastos en USD",
    netUsdExposure: "Exposición Neta a USD",
    taxJurisdiction: "Jurisdicción Fiscal",
    taxJurisdictionValue: "México — ISR / IVA",
    assetsLiabilitiesRisks: "Activos, Pasivos y Riesgos",
    assets: "Activos",
    cash: "Caja",
    accountsReceivable: "Cuentas por Cobrar",
    liabilities: "Pasivos",
    debt: "Deuda",
    accountsPayable: "Cuentas por Pagar",
    risks: "Riesgos",
    fxExposureBadge: "Exposición Cambiaria",
    customerConcentrationBadge: "Concentración de Clientes",
    regulatoryBadge: "Regulatorio",
    branches: "Sucursales",
    branchesSubtitle: "Ingresos ilustrativos por ubicación — datos de demostración",
  },
  optimization: {
    title: "Centro de Optimización",
    subtitle: (c, count, amount) => `${c} · ${count} oportunidades identificadas, ${amount}/año de impacto potencial total`,
    perYear: "por año",
  },
  taxIntelligence: {
    title: "Inteligencia Fiscal",
    subtitle: "Planeación fiscal y análisis de escenarios",
    disclaimer:
      "Este módulo apoya únicamente la planeación fiscal y el análisis de escenarios. No constituye asesoría fiscal, legal o contable, ni una recomendación para tomar ninguna acción. Cada escenario requiere revisión de un profesional fiscal calificado.",
    currentPosition: "Posición Fiscal Estimada Actual",
    currentPositionSubtitle: "Modelo simplificado de ISR / IVA de México basado en los últimos 12 meses",
    taxableIncomeEstimate: "Estimado de Ingreso Gravable",
    estimatedAnnualIsr: "ISR Anual Estimado",
    effectiveRate: "Tasa Efectiva",
    ivaCollected: "IVA Recaudado (est.)",
    scenarioAnalysis: "Análisis de Escenarios",
    taxImpact: "Impacto fiscal",
    cashImpact: "Impacto en caja",
    charitableGiving: "Donativos Filantrópicos",
    charitableGivingSubtitle: (cap, c) =>
      `Los donativos a una donataria autorizada por el SAT son deducibles hasta el 7% de la utilidad gravable del año anterior (~${cap} para ${c}) — ejemplos de eventos abajo`,
    suggestedDonation: "Donativo sugerido",
    estimatedTaxSavings: "Ahorro fiscal estimado",
    donationDisclaimer:
      "Requiere un CFDI de donativo oficial de una donataria autorizada por el SAT — confirma el estatus de autorización y la deducibilidad con un profesional fiscal calificado antes de donar.",
    globalLocationAnalyzer: "Analizador de Ubicaciones para Expansión",
    globalLocationAnalyzerSubtitle: "Mercados mexicanos prospecto para la siguiente sucursal — comparación ilustrativa, datos de demostración",
    colLocation: "Ubicación",
    colTaxEnv: "Entorno Fiscal",
    colLaborCost: "Costo Laboral",
    colTalent: "Talento",
    colOpCost: "Costo Op.",
    colCurrency: "Demanda Turística",
    colScore: "Puntaje",
    riskLabel: "riesgo",
    eventTypes: {
      "Gala Dinner": "Cena de Gala",
      "Charity Run": "Carrera Benéfica",
      "Golf Tournament": "Torneo de Golf",
      "Charity Auction": "Subasta Benéfica",
      "Direct Donation": "Donación Directa",
    },
  },
  fxIntelligence: {
    title: "Inteligencia Cambiaria",
    subtitle: (c) => `${c} · Cómo el USD/MXN afecta al negocio`,
    currentRate: "Tipo de Cambio Actual",
    mxnPerUsd: "MXN por USD",
    volatility: (y) => `Volatilidad ${y}`,
    stdDev: "desv. estándar",
    highLow: (y) => `Máximo / Mínimo ${y}`,
    netUsdExposure: "Exposición Neta a USD",
    historicalTrend: "Tendencia Histórica USD/MXN",
    historicalTrendSubtitle: "Tendencia simulada de largo plazo, con fines de demostración",
    exposureBreakdown: "Desglose de Exposición",
    trailing12: "Últimos 12 meses",
    usdRevenueShare: "Participación de Ingresos en USD",
    usdExpenseShare: "Participación de Gastos en USD",
    payrollExposureMxn: "Exposición de Nómina (denominada en MXN)",
    ttmUsdEquivalentRevenue: "Ingresos Equivalentes en USD (12M)",
    quickScenarios: "Escenarios Cambiarios Rápidos",
    quickScenariosSubtitle: "movimiento de ±10% desde el tipo de cambio actual",
    pesoWeakensTo: (r) => `El peso se deprecia a ${r}`,
    pesoStrengthensTo: (r) => `El peso se aprecia a ${r}`,
    customScenarioNote1: "Para un escenario totalmente personalizado — incluyendo impacto en ingresos, nómina y margen — abre el",
    customScenarioNote2: "Laboratorio de Escenarios",
    whatMovesWithFx: "Qué se Mueve con el Tipo de Cambio",
    correlatedLineItems: "Partidas correlacionadas",
    revenueTtm: "Ingresos (12M)",
    payrollTtm: "Nómina (12M)",
    debt: "Deuda",
    cloudSpendTtm: "Gasto en Nube (12M)",
    ebitdaMargin: "Margen EBITDA",
  },
  scenarioLab: {
    title: "Laboratorio de Escenarios",
    subtitle: (c) => `${c} · Mueve las variables, ve el impacto al instante`,
    variables: "Variables",
    askWhatIf: "Pregunta 'qué pasaría si...'",
    sliderFxRate: "Tipo de cambio USD/MXN",
    sliderRevenue: "Ingresos",
    sliderCustomers: "Número de clientes",
    sliderPayroll: "Nómina",
    sliderHeadcount: "Cambio en plantilla",
    sliderRent: "Renta / instalaciones",
    sliderCloud: "Costos en la nube",
    sliderInterest: "Tasa de interés",
    sliderInflation: "Inflación",
    sliderTax: "Tasa de impuesto",
    sliderDebt: "Deuda nueva / (pago)",
    sliderCapex: "CAPEX adicional",
    presetFx: "El USD/MXN llega a 21.50",
    presetRevenueDrop: "Los ingresos caen 10%",
    presetPayrollUp: "La nómina sube 8%",
    presetHire: "Contratar 15 desarrolladores",
    presetLoseCustomer: "Perder al cliente más grande",
    presetExpand: "Expandir a Colombia",
    projectedImpact: "Impacto Proyectado",
    recalculating: "Recalculando...",
    vsBaseline: "vs. la línea base de los últimos 12 meses",
    statRevenue: "Ingresos",
    statEbitda: "EBITDA",
    statCash: "Caja",
    statMargin: "Margen",
    revenueChartLabel: "Ingresos (12M, MXN)",
    ebitdaChartLabel: "EBITDA (12M, MXN)",
    riskAssessment: "Evaluación de Riesgo",
    riskHigh: "Riesgo elevado — esta combinación debilita significativamente el margen y/o la posición de caja.",
    riskMedium: "Riesgo moderado — vale la pena monitorear, no es alarmante todavía.",
    riskLow: "Riesgo bajo — el negocio absorbe este escenario sin problema.",
  },
  decisionCenter: {
    title: "Centro de Decisiones",
    subtitle: (c) => `${c} · ¿A qué debo prestar atención hoy?`,
    why: "Por qué",
    evidence: "Evidencia",
    impact: "Impacto",
    nextPrefix: "Siguiente:",
    confidencePrefix: "Confianza:",
  },
  opportunityRadar: {
    title: "Radar de Oportunidades",
    subtitle: "Objetivos de inversión y adquisición, calificados por afinidad — datos de demostración",
    aiScore: "Puntaje IA",
    revenue: "Ingresos",
    ebitdaMargin: "Margen EBITDA",
    askingPrice: "Precio Solicitado",
    whyItFits: "Por qué encaja",
    demoOpportunity: "Oportunidad de demostración",
  },
  dealRoom: {
    title: "Sala de Trato IA",
    subtitle: "Sube documentos de due diligence para una revisión preliminar asistida por IA",
    uploadDocuments: "Subir Documentos",
    uploadSubtitle: "Simulado — los archivos no se almacenan ni se transmiten",
    dragHere: "Arrastra archivos aquí o haz clic para buscar",
    anyFileType: "Cualquier tipo de archivo — esto es una simulación de interfaz",
    documentTypesLabel: "Tipos de documento que esta sala entiende",
    aiAnalysis: "Análisis de IA",
    waitingForDocuments: "Esperando documentos",
    preliminaryResults: "Resultados preliminares",
    waitingHint: "Sube documentos para generar una evaluación de riesgo preliminar.",
    ingesting: "Recibiendo documentos...",
    analyzing: "Extrayendo, clasificando y cruzando información...",
    riskScore: "Puntaje de Riesgo",
    riskScoreCaption: "Moderado — proceder con due diligence enfocada",
    redFlags: "Señales de Alerta",
    missingInformation: "Información Faltante",
    questionsForSeller: "Preguntas para el Vendedor",
    preliminaryValuation: "Rango de valuación preliminar",
    docTypes: ["Estados financieros", "Estados de cuenta bancarios", "Documentos fiscales", "Contratos", "Nómina", "Listas de clientes", "Listas de proveedores", "Documentos legales"],
    redFlagItems: [
      "Concentración de ingresos: los 2 principales clientes representan 51% de la facturación",
      "Dos contratos de arrendamiento comercial vencen en 18 meses sin términos de renovación registrados",
      "El registro de nómina no concilia con los estados de cuenta bancarios en 2 de los últimos 12 meses",
    ],
    missingInfoItems: ["Contratos firmados de clientes que representan 30%+ de los ingresos", "Confirmación de la declaración fiscal más reciente (acuse del SAT)"],
    questionItems: ["¿Qué está causando la discrepancia entre nómina y estados de cuenta?", "¿Hay negociaciones de renovación en curso para las dos ubicaciones que vencen?"],
  },
  alerts: {
    title: "Centro de Alertas",
    subtitle: (c, n) => `${c} · ${n} alertas activas`,
    critical: "crítico",
    warning: "advertencia",
    info: "info",
    types: {
      Financial: "Financiero",
      Operational: "Operativo",
      Tax: "Fiscal",
      FX: "Cambiario",
      Risk: "Riesgo",
      Investment: "Inversión",
    },
  },
  decisionMemory: {
    title: "Memoria de Decisiones",
    subtitle: (c) => `${c} · Qué decidimos, por qué, y qué pasó realmente`,
    expected: "Esperado",
    actual: "Real",
    resultWords: { SUCCESS: "ÉXITO", PARTIAL: "PARCIAL", MISSED: "FALLIDO", PENDING: "PENDIENTE" },
  },
  reviews: {
    title: "Reseñas de Clientes",
    subtitle: (c) => `${c} · Lo que dicen los clientes en Google, TripAdvisor, Yelp y Facebook`,
    averageRating: "Calificación Promedio",
    totalReviews: "Reseñas Totales",
    positiveReviews: "Positivas (4-5★)",
    negativeReviews: "Negativas (1-2★)",
    ratingDistribution: "Distribución de Calificaciones",
    bySource: "Por Plataforma",
    byBranch: "Por Sucursal",
    recentReviews: "Más Recientes",
    bestReviews: "Mejores Reseñas",
    worstReviews: "Requieren Atención",
    ownerResponse: "Respuesta del Dueño",
    respondedTo: (pct) => `${pct}% de las reseñas tienen respuesta del dueño`,
  },
  settings: {
    title: "Configuración",
    subtitle: "Acceso, automatización y fuentes de datos",
    companiesInHolding: "Empresas del Holding",
    rolesAccess: "Roles y Accesos",
    rolesAccessSubtitle: "Control de acceso basado en roles — configuración de demostración",
    automationPolicy: "Política de Automatización",
    automationPolicySubtitle: "Recomendar → solicitar aprobación → ejecutar, a tu ritmo",
    connectedDataSources: "Fuentes de Datos Conectadas",
    modeAuto: "Automático",
    modeApproval: "Requiere Aprobación",
    modeManual: "Solo Manual",
    roles: [
      { role: "Propietario", user: OWNER_NAME, access: "Acceso completo a todas las empresas, finanzas y controles de automatización." },
      { role: "Ejecutivo", user: "Elena Marquez", access: "Visibilidad completa en todas las empresas; no puede cambiar la política de automatización." },
      { role: "Finanzas", user: "Ricardo Solis", access: "Detalle financiero completo solo para las empresas asignadas." },
      { role: "Asesor", user: "Externo — Deloitte", access: "Acceso de solo lectura a Inteligencia Fiscal y Memoria de Decisiones." },
      { role: "Observador", user: "Observador del Consejo", access: "Solo Resumen y Operación en Vivo, sin detalle subyacente." },
    ],
    automationActionLabels: {
      "Convert currency (FX hedge execution)": "Convertir divisa (ejecución de cobertura cambiaria)",
      "Pay payroll": "Pagar nómina",
      "Send low cash-balance alert": "Enviar alerta de saldo bajo en caja",
      "Renegotiate vendor contract": "Renegociar contrato con proveedor",
      "Post AI-generated tax scenario for review": "Publicar escenario fiscal generado por IA para revisión",
      "Move idle cash to short-duration treasury": "Mover caja ociosa a instrumentos de corto plazo",
    },
  },
  properties: {
    title: "Propiedades",
    subtitle: "Tus departamentos en renta, inquilinos y contratos",
    addApartment: "Agregar departamento",
    editApartment: "Editar departamento",
    emptyTitle: "Aún no hay departamentos",
    emptyBody: "Agrega tu primer departamento para dar seguimiento a inquilinos y contratos. Los datos se guardan solo en este navegador.",
    loading: "Cargando…",
    colApartment: "Departamento",
    colAddress: "Dirección",
    colStatus: "Estado",
    colRent: "Renta mensual",
    colTenant: "Inquilino",
    colActions: "Acciones",
    occupied: "Ocupado",
    vacant: "Vacío",
    noTenant: "—",
    edit: "Editar",
    delete: "Eliminar",
    confirmDelete: "Eliminar departamento",
    confirmDeleteBody: "Se eliminará el departamento y su contrato. Esta acción no se puede deshacer.",
    markVacant: "Marcar como vacío",
    manageLease: "Gestionar contrato",
    addLease: "Agregar inquilino y contrato",
    editLease: "Editar inquilino y contrato",
    apartmentSection: "Departamento",
    leaseSection: "Inquilino y contrato",
    name: "Nombre / unidad",
    address: "Dirección",
    tenantName: "Nombre del inquilino",
    phone: "Teléfono",
    email: "Correo electrónico",
    leaseStart: "Inicio del contrato",
    leaseEnd: "Fin del contrato",
    monthlyRent: "Renta mensual (MXN)",
    dueDay: "Día de pago del mes",
    deposit: "Depósito (MXN)",
    save: "Guardar",
    cancel: "Cancelar",
    totalApartments: "Departamentos",
    occupiedCount: "Ocupados",
    vacantCount: "Vacíos",
    monthlyIncome: "Renta mensual total",
    optional: "opcional",
    dueDayValue: (n) => `Día ${n}`,
    errors: {
      nameRequired: "El nombre es obligatorio.",
      tenantRequired: "El nombre del inquilino es obligatorio.",
      emailInvalid: "Ingresa un correo válido.",
      startRequired: "El inicio del contrato es obligatorio.",
      endRequired: "El fin del contrato es obligatorio.",
      endAfterStart: "El fin del contrato debe ser posterior al inicio.",
      rentPositive: "La renta debe ser un número entero mayor que 0.",
      dueDayRange: "El día de pago debe ser un entero de 1 a 31.",
      depositNegative: "El depósito debe ser un entero de 0 o más.",
      dateInvalid: "Ingresa una fecha válida.",
    },
  },
};

const dictionaries = { en, es };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}
