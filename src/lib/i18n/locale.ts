export type Locale = "en" | "es";

export type SearchParamsPromise = Promise<{ [key: string]: string | string[] | undefined }>;

export async function resolveLocale(searchParams: SearchParamsPromise): Promise<Locale> {
  const sp = await searchParams;
  const raw = sp.lang;
  const val = Array.isArray(raw) ? raw[0] : raw;
  return val === "es" ? "es" : "en";
}
