"use server";

import { runScenario } from "@/services/simulator";
import type { ScenarioInputs, ScenarioResult } from "@/services/simulator";

export async function computeScenario(companyId: string, inputs: ScenarioInputs): Promise<ScenarioResult> {
  return runScenario(companyId, inputs);
}
