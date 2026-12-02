import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { PropertiesClient } from "@/components/properties/PropertiesClient";

export default async function PropertiesPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const lang = await resolveLocale(searchParams);
  const { dueDayValue, ...rest } = getDict(lang).properties;
  // Functions are not serializable: pass the due-day prefix as a plain string.
  const dueDayPrefix = dueDayValue(0).replace("0", "").trim();
  return <PropertiesClient t={{ ...rest, dueDayPrefix }} />;
}
