import type { Bilingual } from "@/domain/types";
import type { Locale } from "@/lib/i18n/locale";

export function pick(b: Bilingual, lang: Locale): string {
  return lang === "es" ? b.es : b.en;
}
