import type { CompanyBranch } from "@/domain/types";

// Hand-authored, illustrative branch-level breakdown for multi-location companies —
// not derived from the financial generator, so totals won't tie out exactly to the
// company-level P&L. Used to show per-location performance on Business Blueprint.
const BRANCH_DATA: Record<string, Omit<CompanyBranch, "id" | "companyId">[]> = {
  "london-bistro-cafe": [
    { name: "El Médano (Flagship)", city: "Cabo San Lucas", monthlyRevenueMXN: 430_000, momChangePct: 0.082 },
    { name: "Centro", city: "San José del Cabo", monthlyRevenueMXN: 285_000, momChangePct: 0.051 },
    { name: "Malecón", city: "La Paz", monthlyRevenueMXN: 260_000, momChangePct: 0.114 },
    { name: "Plaza Todos Santos", city: "Todos Santos", monthlyRevenueMXN: 205_000, momChangePct: 0.067 },
    { name: "Marina", city: "Cabo San Lucas", monthlyRevenueMXN: 245_000, momChangePct: 0.142 },
    { name: "Malecón Loreto", city: "Loreto", monthlyRevenueMXN: 145_000, momChangePct: 0.098 },
    { name: "Puerto Los Cabos", city: "San José del Cabo", monthlyRevenueMXN: 185_000, momChangePct: 0.073 },
    {
      name: "El Centenario",
      city: "La Paz",
      monthlyRevenueMXN: 123_000,
      momChangePct: -0.065,
      note: "Foot traffic down since a competing café opened nearby and the street underwent utility construction.",
    },
    { name: "Pescadero", city: "Pescadero", monthlyRevenueMXN: 131_000, momChangePct: 0.195 },
  ],
};

export function generateBranches(companyId: string): CompanyBranch[] {
  const branches = BRANCH_DATA[companyId];
  if (!branches) return [];
  return branches.map((b, i) => ({ ...b, id: `${companyId}-branch-${i + 1}`, companyId }));
}
