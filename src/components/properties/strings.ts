import type { Dict } from "@/lib/i18n/dictionary";

type P = Dict["properties"];
/** Serializable strings for client components (functions replaced by plain strings). */
export type PropertiesStrings = Omit<P, "dueDayValue"> & { dueDayPrefix: string };
