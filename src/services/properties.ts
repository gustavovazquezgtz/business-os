import type { Apartment, ApartmentStatus, Lease } from "@/domain/properties";

export type ApartmentErrors = Partial<Record<"name", ErrorKey>>;
export type LeaseErrors = Partial<
  Record<"tenantName" | "email" | "startDate" | "endDate" | "monthlyRent" | "dueDay" | "deposit", ErrorKey>
>;
export type ErrorKey =
  | "nameRequired"
  | "tenantRequired"
  | "emailInvalid"
  | "startRequired"
  | "endRequired"
  | "endAfterStart"
  | "rentPositive"
  | "dueDayRange"
  | "depositNegative"
  | "dateInvalid";

/** Raw form values (strings) for a lease. */
export interface LeaseInput {
  tenantName: string;
  phone: string;
  email: string;
  startDate: string;
  endDate: string;
  monthlyRent: string;
  dueDay: string;
  deposit: string;
}

export function apartmentStatus(a: Apartment): ApartmentStatus {
  return a.lease ? "occupied" : "vacant";
}

export function isValidIsoDate(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

function parseWhole(s: string): number | null {
  const t = s.trim();
  if (!/^-?\d+$/.test(t)) return null;
  return Number(t);
}

export function validateApartment(input: { name: string }): ApartmentErrors {
  return input.name.trim() ? {} : { name: "nameRequired" };
}

export function validateLease(input: LeaseInput): LeaseErrors {
  const e: LeaseErrors = {};
  if (!input.tenantName.trim()) e.tenantName = "tenantRequired";
  if (input.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) e.email = "emailInvalid";

  if (!input.startDate) e.startDate = "startRequired";
  else if (!isValidIsoDate(input.startDate)) e.startDate = "dateInvalid";
  if (!input.endDate) e.endDate = "endRequired";
  else if (!isValidIsoDate(input.endDate)) e.endDate = "dateInvalid";
  if (!e.startDate && !e.endDate && input.endDate <= input.startDate) e.endDate = "endAfterStart";

  const rent = parseWhole(input.monthlyRent);
  if (rent === null || rent <= 0) e.monthlyRent = "rentPositive";
  const day = parseWhole(input.dueDay);
  if (day === null || day < 1 || day > 31) e.dueDay = "dueDayRange";
  if (input.deposit.trim()) {
    const dep = parseWhole(input.deposit);
    if (dep === null || dep < 0) e.deposit = "depositNegative";
  }
  return e;
}

/** Call only after validateLease returned no errors. */
export function leaseFromInput(input: LeaseInput): Lease {
  return {
    tenantName: input.tenantName.trim(),
    phone: input.phone.trim() || undefined,
    email: input.email.trim() || undefined,
    startDate: input.startDate,
    endDate: input.endDate,
    monthlyRent: Number(input.monthlyRent.trim()),
    dueDay: Number(input.dueDay.trim()),
    deposit: input.deposit.trim() ? Number(input.deposit.trim()) : undefined,
  };
}

export function leaseToInput(l?: Lease): LeaseInput {
  return {
    tenantName: l?.tenantName ?? "",
    phone: l?.phone ?? "",
    email: l?.email ?? "",
    startDate: l?.startDate ?? "",
    endDate: l?.endDate ?? "",
    monthlyRent: l ? String(l.monthlyRent) : "",
    dueDay: l ? String(l.dueDay) : "",
    deposit: l?.deposit !== undefined ? String(l.deposit) : "",
  };
}

export function summarize(apartments: Apartment[]) {
  const occupied = apartments.filter((a) => a.lease);
  return {
    total: apartments.length,
    occupied: occupied.length,
    vacant: apartments.length - occupied.length,
    monthlyRentRoll: occupied.reduce((s, a) => s + (a.lease?.monthlyRent ?? 0), 0),
  };
}
