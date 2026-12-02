export interface ExecutiveBriefContext {
  companyName: string;
  ownerName: string;
  cashMXN: number;
  revenueTtmMXN: number;
  ebitdaMarginTtmPct: number;
  revenueMomPct: number;
  fxExposureMXN: number;
  fxChangePct: number;
  topOpportunityTitle?: string;
  topOpportunityImpactMXN?: number;
  opportunityCount: number;
  criticalAlertCount: number;
  lang: "en" | "es";
}

export interface AIProvider {
  readonly name: string;
  generateExecutiveBrief(ctx: ExecutiveBriefContext): Promise<string>;
}

function fmtMXN(n: number): string {
  return `MXN ${Math.round(n).toLocaleString("en-US")}`;
}

// Deterministic, template-driven "AI" so the product works with zero API keys
// configured. Swap this out for a real AIProvider (Anthropic, etc.) behind the
// same interface once a key is available — nothing above this layer changes.
class MockAIProvider implements AIProvider {
  readonly name = "mock";

  async generateExecutiveBrief(ctx: ExecutiveBriefContext): Promise<string> {
    if (ctx.lang === "es") return this.generateExecutiveBriefEs(ctx);

    const health = ctx.ebitdaMarginTtmPct > 0.15 ? "financially healthy" : ctx.ebitdaMarginTtmPct > 0 ? "profitable but margin-constrained" : "operating at a loss";
    const momentum = ctx.revenueMomPct >= 0 ? `revenue is up ${(ctx.revenueMomPct * 100).toFixed(1)}% month-over-month` : `revenue is down ${Math.abs(ctx.revenueMomPct * 100).toFixed(1)}% month-over-month`;
    const fxNote = Math.abs(ctx.fxChangePct) > 0.02
      ? ` USD exposure moved ${ctx.fxChangePct >= 0 ? "in your favor" : "against you"} by ${(Math.abs(ctx.fxChangePct) * 100).toFixed(1)}% this quarter on ${fmtMXN(ctx.fxExposureMXN)} of net exposure.`
      : "";
    const oppNote = ctx.topOpportunityTitle && ctx.topOpportunityImpactMXN
      ? ` I identified ${ctx.opportunityCount} optimization opportunit${ctx.opportunityCount === 1 ? "y" : "ies"} — the highest-impact is "${ctx.topOpportunityTitle}" at an estimated ${fmtMXN(ctx.topOpportunityImpactMXN)}/year.`
      : "";
    const alertNote = ctx.criticalAlertCount > 0 ? ` ${ctx.criticalAlertCount} critical alert${ctx.criticalAlertCount === 1 ? "" : "s"} need attention today.` : "";

    return `Good morning, ${ctx.ownerName}. ${ctx.companyName} is ${health} with ${fmtMXN(ctx.cashMXN)} in cash and a trailing EBITDA margin of ${(ctx.ebitdaMarginTtmPct * 100).toFixed(1)}%. Overall, ${momentum}.${fxNote}${oppNote}${alertNote}`;
  }

  private generateExecutiveBriefEs(ctx: ExecutiveBriefContext): string {
    const health = ctx.ebitdaMarginTtmPct > 0.15 ? "financieramente saludable" : ctx.ebitdaMarginTtmPct > 0 ? "rentable pero con margen ajustado" : "operando con pérdidas";
    const momentum = ctx.revenueMomPct >= 0 ? `los ingresos subieron ${(ctx.revenueMomPct * 100).toFixed(1)}% respecto al mes anterior` : `los ingresos bajaron ${Math.abs(ctx.revenueMomPct * 100).toFixed(1)}% respecto al mes anterior`;
    const fxNote = Math.abs(ctx.fxChangePct) > 0.02
      ? ` La exposición al USD se movió ${ctx.fxChangePct >= 0 ? "a tu favor" : "en tu contra"} un ${(Math.abs(ctx.fxChangePct) * 100).toFixed(1)}% este trimestre sobre ${fmtMXN(ctx.fxExposureMXN)} de exposición neta.`
      : "";
    const oppNote = ctx.topOpportunityTitle && ctx.topOpportunityImpactMXN
      ? ` Identifiqué ${ctx.opportunityCount} oportunidad${ctx.opportunityCount === 1 ? "" : "es"} de optimización — la de mayor impacto es "${ctx.topOpportunityTitle}" con un estimado de ${fmtMXN(ctx.topOpportunityImpactMXN)}/año.`
      : "";
    const alertNote = ctx.criticalAlertCount > 0 ? ` ${ctx.criticalAlertCount} alerta${ctx.criticalAlertCount === 1 ? "" : "s"} crítica${ctx.criticalAlertCount === 1 ? "" : "s"} requiere${ctx.criticalAlertCount === 1 ? "" : "n"} atención hoy.` : "";

    return `Buenos días, ${ctx.ownerName}. ${ctx.companyName} está ${health}, con ${fmtMXN(ctx.cashMXN)} en caja y un margen EBITDA acumulado de ${(ctx.ebitdaMarginTtmPct * 100).toFixed(1)}%. En general, ${momentum}.${fxNote}${oppNote}${alertNote}`;
  }
}

let cachedProvider: AIProvider | null = null;

export function getAIProvider(): AIProvider {
  if (!cachedProvider) {
    // ANTHROPIC_API_KEY or similar would be checked here to select a live
    // provider; for the MVP we always run on deterministic mock data.
    cachedProvider = new MockAIProvider();
  }
  return cachedProvider;
}
