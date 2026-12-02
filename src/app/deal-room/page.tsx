import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { DealRoomClient } from "@/components/dealroom/DealRoomClient";

export default async function DealRoomPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang).dealRoom;
  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{t.subtitle}</p>
      </div>
      <DealRoomClient lang={lang} />
    </div>
  );
}
