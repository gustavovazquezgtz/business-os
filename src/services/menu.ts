import { repository } from "@/data/repository";
import type { MenuItemSales } from "@/domain/types";

export interface MenuPerformance {
  items: MenuItemSales[];
  bestSellers: MenuItemSales[];
  worstSellers: MenuItemSales[];
  totalRevenueMonthlyMXN: number;
}

export function menuPerformance(companyId: string): MenuPerformance {
  const items = repository.menuItemSales(companyId);
  const bestSellers = [...items].sort((a, b) => b.unitsSoldMonthly - a.unitsSoldMonthly).slice(0, 5);
  const worstSellers = [...items].sort((a, b) => a.momChangePct - b.momChangePct).slice(0, 5);
  return {
    items,
    bestSellers,
    worstSellers,
    totalRevenueMonthlyMXN: items.reduce((a, i) => a + i.revenueMonthlyMXN, 0),
  };
}
