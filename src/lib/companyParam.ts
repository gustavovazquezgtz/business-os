import { COMPANY_PROFILES, FLAGSHIP_COMPANY_ID } from "@/data/generators/companies";

export type SearchParamsPromise = Promise<{ [key: string]: string | string[] | undefined }>;

export async function resolveCompanyId(searchParams: SearchParamsPromise): Promise<string> {
  const sp = await searchParams;
  const raw = sp.company;
  const id = Array.isArray(raw) ? raw[0] : raw;
  if (id === "holding") return "holding";
  if (id && COMPANY_PROFILES.some((c) => c.id === id)) return id;
  return FLAGSHIP_COMPANY_ID;
}

export function isHolding(companyId: string | undefined | null): boolean {
  return companyId === "holding";
}
