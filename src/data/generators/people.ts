import { Rng } from "@/lib/prng";
import type { CompanyProfile, Customer, Employee, Vendor } from "@/domain/types";
import type { CompanyGenConfig } from "@/data/generators/companies";
import { APP_NOW } from "@/data/now";

const FIRST_NAMES = [
  "Mariana", "Javier", "Sofia", "Diego", "Ana", "Carlos", "Valeria", "Luis",
  "Camila", "Ricardo", "Fernanda", "Alejandro", "Paola", "Eduardo", "Daniela",
  "Sergio", "Ximena", "Rodrigo", "Isabel", "Manuel", "Gabriela", "Andres",
  "Renata", "Miguel", "Natalia", "Emilio", "Lucia", "Hector", "Adriana", "Raul",
];
const LAST_NAMES = [
  "Hernandez", "Garcia", "Martinez", "Lopez", "Gonzalez", "Perez", "Sanchez",
  "Ramirez", "Torres", "Flores", "Rivera", "Gomez", "Diaz", "Reyes", "Morales",
  "Cruz", "Ortiz", "Gutierrez", "Chavez", "Ramos", "Vazquez", "Castillo",
];

const DEPARTMENTS_BY_INDUSTRY: Record<string, Employee["department"][]> = {
  "Café & Bakery": ["Kitchen", "Kitchen", "Front of House", "Front of House", "Front of House", "Operations", "Executive"],
};

const ROLE_BY_DEPT: Record<string, string[]> = {
  Operations: ["Operations Analyst", "Operations Manager", "Regional Branch Manager"],
  Executive: ["General Manager", "Director of Operations", "Owner-Operator"],
  Kitchen: ["Line Cook", "Sous Chef", "Head Chef", "Prep Cook", "Baker"],
  "Front of House": ["Server", "Host", "Shift Supervisor", "Barista", "Cashier"],
};

export function generateEmployees(profile: CompanyProfile, cfg: CompanyGenConfig): Employee[] {
  const rng = new Rng(`employees-${profile.id}`);
  const depts = DEPARTMENTS_BY_INDUSTRY[profile.industry];
  const employees: Employee[] = [];
  const totalToGenerate = profile.headcountTarget + rng.int(4, 10); // includes some terminated history

  for (let i = 0; i < totalToGenerate; i++) {
    const dept = rng.pick(depts);
    const roles = ROLE_BY_DEPT[dept];
    const startYearsAgo = rng.range(0, APP_NOW.getFullYear() - profile.foundedYear + 0.5);
    const start = new Date(APP_NOW);
    start.setMonth(start.getMonth() - Math.round(startYearsAgo * 12));

    const isTerminated = i >= profile.headcountTarget && rng.bool(0.7);
    let endDate: string | undefined;
    if (isTerminated) {
      const end = new Date(start);
      end.setMonth(end.getMonth() + rng.int(3, 30));
      if (end < APP_NOW) endDate = end.toISOString().slice(0, 10);
    }

    const salaryVariance = 1 + rng.gaussian(0, 0.28);
    employees.push({
      id: `${profile.id}-emp-${i + 1}`,
      companyId: profile.id,
      name: `${rng.pick(FIRST_NAMES)} ${rng.pick(LAST_NAMES)}`,
      role: rng.pick(roles),
      department: dept,
      location: profile.location,
      monthlySalaryMXN: Math.max(9000, Math.round(cfg.avgMonthlySalaryMXN * salaryVariance)),
      startDate: start.toISOString().slice(0, 10),
      status: endDate ? "Terminated" : "Active",
      endDate,
    });
  }
  return employees;
}

const CUSTOMER_NAME_POOLS: Record<string, string[]> = {
  "Café & Bakery": [
    "Riu Hotels Breakfast Partnership",
    "Los Cabos Corporate Events Co.",
    "Cabo Wedding Planners Collective",
    "Grupo Vidanta Concierge Program",
    "Pueblo Bonito Resorts Catering Program",
    "Cabo del Sol Golf Club Catering",
    "Los Cabos International Airport VIP Lounge Supply",
    "Todos Santos Film Festival Catering",
    "Baja Ferries Corporate Lunch Program",
    "AmCham Los Cabos — Monthly Breakfast Series",
  ],
};

export function generateCustomers(profile: CompanyProfile): Customer[] {
  const rng = new Rng(`customers-${profile.id}`);
  const pool = CUSTOMER_NAME_POOLS[profile.industry];
  const shares = distributeConcentrated(pool.length, rng);
  return pool.map((name, i) => ({
    id: `${profile.id}-cust-${i + 1}`,
    companyId: profile.id,
    name,
    segment: rng.pick(["Enterprise", "Mid-Market", "Growth"]),
    country: profile.usdRevenueShare > 0.3 ? rng.pick(["United States", "United States", "Canada", "Mexico"]) : "Mexico",
    currency: profile.usdRevenueShare > 0.3 ? rng.pick(["USD", "USD", "MXN"]) : "MXN",
    annualRevenue: 0,
    shareOfRevenue: shares[i],
    since: `${profile.foundedYear + rng.int(0, 3)}-${String(rng.int(1, 12)).padStart(2, "0")}-01`,
    riskScore: Math.round(shares[i] * 220),
  }));
}

function distributeConcentrated(n: number, rng: Rng): number[] {
  const raw = Array.from({ length: n }, (_, i) => Math.pow(rng.range(0.4, 1), i === 0 ? 0.4 : 1.6));
  const sum = raw.reduce((a, b) => a + b, 0);
  return raw.map((v) => v / sum).sort((a, b) => b - a);
}

const VENDOR_POOLS: Record<string, { name: string; category: string; currency: "USD" | "MXN"; type: Vendor["contractType"] }[]> = {
  "Café & Bakery": [
    { name: "Finca Coffee Roasters", category: "Coffee Beans", currency: "MXN", type: "Recurring Service" },
    { name: "Bimbo Panificación", category: "Bakery Supply", currency: "MXN", type: "Recurring Service" },
    { name: "Sysco Mexico", category: "Food Supply", currency: "MXN", type: "Recurring Service" },
    { name: "Produce Baja Fresh", category: "Produce Supply", currency: "MXN", type: "Recurring Service" },
    { name: "CFE", category: "Utilities", currency: "MXN", type: "Recurring Service" },
    { name: "Clip", category: "Point of Sale", currency: "MXN", type: "Recurring SaaS" },
    { name: "Grupo Inmobiliario Los Cabos", category: "Lease", currency: "MXN", type: "Lease" },
    { name: "Nomina MX Payroll Services", category: "Payroll", currency: "MXN", type: "Payroll Provider" },
    { name: "DiDi Food Business", category: "Delivery Platform", currency: "MXN", type: "Recurring SaaS" },
    { name: "Telcel Empresarial", category: "Telecom & Internet", currency: "MXN", type: "Recurring Service" },
  ],
};

export function generateVendors(profile: CompanyProfile, monthlyOpexBase: number): Vendor[] {
  const rng = new Rng(`vendors-${profile.id}`);
  const pool = VENDOR_POOLS[profile.industry];
  const shares = distributeConcentrated(pool.length, rng);
  return pool.map((v, i) => ({
    id: `${profile.id}-vendor-${i + 1}`,
    companyId: profile.id,
    name: v.name,
    category: v.category,
    country: v.currency === "USD" ? "United States" : "Mexico",
    currency: v.currency,
    monthlySpend: Math.round(monthlyOpexBase * shares[i] * 0.6),
    contractType: v.type,
  }));
}
