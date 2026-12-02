import type { MenuItemSales } from "@/domain/types";

// Hand-authored, illustrative group-wide monthly menu performance — units/prices chosen
// so total revenue ties roughly to the branch-level revenue total (branches.ts), not
// randomly generated. Mirrors a real café's mix: coffee and breakfast staples dominate,
// a few higher-priced items (salmon bagel, salad, waffle) are the slow movers.
const MENU_DATA: Record<string, Omit<MenuItemSales, "id" | "companyId">[]> = {
  "london-bistro-cafe": [
    { name: "Croissant con Bechamel y Jamón", categoryKey: "breakfast", unitsSoldMonthly: 2500, revenueMonthlyMXN: 237_500, momChangePct: 0.08 },
    { name: "French Toast", categoryKey: "breakfast", unitsSoldMonthly: 1800, revenueMonthlyMXN: 198_000, momChangePct: 0.05 },
    { name: "Cappuccino", categoryKey: "hot-drinks", unitsSoldMonthly: 3300, revenueMonthlyMXN: 181_500, momChangePct: 0.03 },
    { name: "Chilaquiles Verdes", categoryKey: "breakfast", unitsSoldMonthly: 1500, revenueMonthlyMXN: 180_000, momChangePct: 0.06 },
    { name: "Latte", categoryKey: "hot-drinks", unitsSoldMonthly: 2800, revenueMonthlyMXN: 162_400, momChangePct: 0.02 },
    { name: "Jugo Natural (Naranja / Verde)", categoryKey: "cold-drinks-juices", unitsSoldMonthly: 2500, revenueMonthlyMXN: 162_500, momChangePct: 0.09 },
    { name: "Huevos Rancheros", categoryKey: "breakfast", unitsSoldMonthly: 1225, revenueMonthlyMXN: 140_875, momChangePct: 0.04 },
    { name: "Avocado Toast", categoryKey: "breakfast", unitsSoldMonthly: 930, revenueMonthlyMXN: 120_900, momChangePct: 0.11 },
    { name: "Americano", categoryKey: "hot-drinks", unitsSoldMonthly: 2380, revenueMonthlyMXN: 99_960, momChangePct: 0.01 },
    { name: "Sandwich Club", categoryKey: "mains", unitsSoldMonthly: 740, revenueMonthlyMXN: 99_900, momChangePct: -0.02 },
    { name: "Pan Francés (canasta)", categoryKey: "bakery", unitsSoldMonthly: 1665, revenueMonthlyMXN: 79_920, momChangePct: 0.0 },
    { name: "Omelette de la Casa", categoryKey: "breakfast", unitsSoldMonthly: 640, revenueMonthlyMXN: 80_000, momChangePct: -0.03 },
    { name: "Tres Leches", categoryKey: "desserts", unitsSoldMonthly: 1030, revenueMonthlyMXN: 70_040, momChangePct: 0.07 },
    { name: "Menú Infantil", categoryKey: "kids-menu", unitsSoldMonthly: 630, revenueMonthlyMXN: 59_850, momChangePct: 0.05 },
    { name: "Bagel con Salmón", categoryKey: "mains", unitsSoldMonthly: 260, revenueMonthlyMXN: 40_300, momChangePct: -0.18 },
    { name: "Ensalada de la Casa", categoryKey: "mains", unitsSoldMonthly: 270, revenueMonthlyMXN: 29_700, momChangePct: -0.22 },
    { name: "Waffle Belga", categoryKey: "breakfast", unitsSoldMonthly: 305, revenueMonthlyMXN: 29_890, momChangePct: -0.24 },
    { name: "Flan Napolitano", categoryKey: "desserts", unitsSoldMonthly: 515, revenueMonthlyMXN: 29_870, momChangePct: -0.06 },
  ],
};

export function generateMenuItemSales(companyId: string): MenuItemSales[] {
  const items = MENU_DATA[companyId];
  if (!items) return [];
  return items.map((item, i) => ({ ...item, id: `${companyId}-menu-${i + 1}`, companyId }));
}
