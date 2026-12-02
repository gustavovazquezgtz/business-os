import { resolveCompanyId } from "@/lib/companyParam";
import { resolveLocale } from "@/lib/i18n/locale";
import { getDict } from "@/lib/i18n/dictionary";
import { repository } from "@/data/repository";
import { currentRate } from "@/services/fx";
import { defaultScenarioInputs, runScenario } from "@/services/simulator";
import { ScenarioLabClient } from "@/components/scenario/ScenarioLabClient";

export default async function ScenarioLabPage({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const paramCompanyId = await resolveCompanyId(searchParams);
  const lang = await resolveLocale(searchParams);
  const t = getDict(lang);
  const companyId = paramCompanyId;
  const company = repository.company(companyId);
  const { rate } = currentRate();
  const defaults = defaultScenarioInputs();
  const initialResult = runScenario(companyId, defaults);

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.scenarioLab.title}</h1>
        <p className="text-sm text-text-tertiary mt-1">{t.scenarioLab.subtitle(company.name)}</p>
      </div>
      <ScenarioLabClient companyId={companyId} defaults={defaults} baseRate={rate} initialResult={initialResult} lang={lang} />
    </div>
  );
}
