import "server-only";
import type { SeedBundle } from "@/domain/types";
import raw from "@/data/seed/bundle.json";

const bundle = raw as unknown as SeedBundle;

class Repository {
  readonly bundle: SeedBundle = bundle;

  private financialsByCompany = new Map<string, SeedBundle["financials"]>();
  private employeesByCompany = new Map<string, SeedBundle["employees"]>();
  private customersByCompany = new Map<string, SeedBundle["customers"]>();
  private vendorsByCompany = new Map<string, SeedBundle["vendors"]>();
  private decisionMemoryByCompany = new Map<string, SeedBundle["decisionMemory"]>();
  private branchesByCompany = new Map<string, SeedBundle["branches"]>();
  private reviewsByCompany = new Map<string, SeedBundle["reviews"]>();
  private attendanceByCompany = new Map<string, SeedBundle["attendanceRecords"]>();
  private wasteByCompany = new Map<string, SeedBundle["wasteRecords"]>();
  private dailySalesPatternsByCompany = new Map<string, SeedBundle["dailySalesPatterns"]>();
  private staffingRecommendationsByCompany = new Map<string, SeedBundle["staffingRecommendations"]>();
  private menuItemSalesByCompany = new Map<string, SeedBundle["menuItemSales"]>();

  constructor() {
    for (const c of bundle.companies) {
      this.financialsByCompany.set(
        c.id,
        bundle.financials.filter((f) => f.companyId === c.id)
      );
      this.employeesByCompany.set(
        c.id,
        bundle.employees.filter((e) => e.companyId === c.id)
      );
      this.customersByCompany.set(
        c.id,
        bundle.customers.filter((cu) => cu.companyId === c.id)
      );
      this.vendorsByCompany.set(
        c.id,
        bundle.vendors.filter((v) => v.companyId === c.id)
      );
      this.decisionMemoryByCompany.set(
        c.id,
        bundle.decisionMemory.filter((d) => d.companyId === c.id)
      );
      this.branchesByCompany.set(
        c.id,
        bundle.branches.filter((b) => b.companyId === c.id)
      );
      this.reviewsByCompany.set(
        c.id,
        bundle.reviews.filter((r) => r.companyId === c.id)
      );
      this.attendanceByCompany.set(
        c.id,
        bundle.attendanceRecords.filter((a) => a.companyId === c.id)
      );
      this.wasteByCompany.set(
        c.id,
        bundle.wasteRecords.filter((w) => w.companyId === c.id)
      );
      this.dailySalesPatternsByCompany.set(
        c.id,
        bundle.dailySalesPatterns.filter((d) => d.companyId === c.id)
      );
      this.staffingRecommendationsByCompany.set(
        c.id,
        bundle.staffingRecommendations.filter((s) => s.companyId === c.id)
      );
      this.menuItemSalesByCompany.set(
        c.id,
        bundle.menuItemSales.filter((m) => m.companyId === c.id)
      );
    }
  }

  companies() {
    return this.bundle.companies;
  }

  company(companyId: string) {
    const found = this.bundle.companies.find((c) => c.id === companyId);
    if (!found) throw new Error(`Unknown company: ${companyId}`);
    return found;
  }

  financials(companyId: string) {
    return this.financialsByCompany.get(companyId) ?? [];
  }

  employees(companyId: string) {
    return this.employeesByCompany.get(companyId) ?? [];
  }

  customers(companyId: string) {
    return this.customersByCompany.get(companyId) ?? [];
  }

  vendors(companyId: string) {
    return this.vendorsByCompany.get(companyId) ?? [];
  }

  decisionMemory(companyId: string) {
    return this.decisionMemoryByCompany.get(companyId) ?? [];
  }

  branches(companyId: string) {
    return this.branchesByCompany.get(companyId) ?? [];
  }

  reviews(companyId: string) {
    return this.reviewsByCompany.get(companyId) ?? [];
  }

  attendanceRecords(companyId: string) {
    return this.attendanceByCompany.get(companyId) ?? [];
  }

  wasteRecords(companyId: string) {
    return this.wasteByCompany.get(companyId) ?? [];
  }

  dailySalesPatterns(companyId: string) {
    return this.dailySalesPatternsByCompany.get(companyId) ?? [];
  }

  staffingRecommendations(companyId: string) {
    return this.staffingRecommendationsByCompany.get(companyId) ?? [];
  }

  menuItemSales(companyId: string) {
    return this.menuItemSalesByCompany.get(companyId) ?? [];
  }

  fxMonthly() {
    return this.bundle.fxHistoryMonthly;
  }

  fxDaily() {
    return this.bundle.fxHistoryDaily;
  }

  dataSources() {
    return this.bundle.dataSources;
  }

  locationScores() {
    return this.bundle.locationScores;
  }

  opportunityRadar() {
    return this.bundle.opportunityRadar;
  }
}

export const repository = new Repository();
