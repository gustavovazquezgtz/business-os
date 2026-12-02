import { optimizationOpportunities } from "@/services/optimization";
import { fxExposure } from "@/services/fx";
import { companyKPIs } from "@/services/financial";
import { taxScenarios } from "@/services/tax";
import { repository } from "@/data/repository";
import type { Locale } from "@/lib/i18n/locale";

export interface DecisionItem {
  id: string;
  rank: number;
  title: string;
  impactLabel: string;
  why: string;
  evidence: string[];
  impact: string;
  risk: "Low" | "Medium" | "High";
  confidence: number;
  nextStep: string;
}

function fmtMXN(n: number): string {
  return `MXN ${Math.round(n).toLocaleString("en-US")}`;
}

export function topDecisions(companyId: string, lang: Locale = "en"): DecisionItem[] {
  const es = lang === "es";
  const opportunities = optimizationOpportunities(companyId, lang);
  const exposure = fxExposure(companyId);
  const kpis = companyKPIs(companyId);
  const scenarios = taxScenarios(companyId, lang);
  const customers = repository.customers(companyId);
  const topCustomer = [...customers].sort((a, b) => b.shareOfRevenue - a.shareOfRevenue)[0];
  const bestTaxScenario = [...scenarios].sort((a, b) => a.estimatedTaxImpactMXN - b.estimatedTaxImpactMXN)[0];

  const items: Omit<DecisionItem, "rank">[] = [];

  const topOpp = opportunities[0];
  if (topOpp) {
    items.push({
      id: `${companyId}-dec-opt`,
      title: topOpp.title,
      impactLabel: `+${fmtMXN(topOpp.annualImpactMXN)}/${es ? "año" : "year"}`,
      why: topOpp.description,
      evidence: topOpp.evidence,
      impact: es
        ? `Impacto anual estimado de ${fmtMXN(topOpp.annualImpactMXN)} con ${topOpp.confidence}% de confianza.`
        : `Estimated annual impact of ${fmtMXN(topOpp.annualImpactMXN)} with ${topOpp.confidence}% confidence.`,
      risk: topOpp.difficulty === "High" ? "High" : topOpp.difficulty === "Medium" ? "Medium" : "Low",
      confidence: topOpp.confidence,
      nextStep: es ? "Revisar en el Centro de Optimización y asignar un responsable." : "Review in Optimization Center and assign an owner.",
    });
  }

  items.push({
    id: `${companyId}-dec-fx`,
    title: es ? "Revisar la exposición a USD antes del próximo movimiento cambiario" : "Review USD exposure ahead of next FX move",
    impactLabel: `${fmtMXN(Math.abs(exposure.netUsdExposureMXN) * 0.05)}–${fmtMXN(Math.abs(exposure.netUsdExposureMXN) * 0.1)}`,
    why: es
      ? `La exposición neta a USD es actualmente ${fmtMXN(exposure.netUsdExposureMXN)} (12 meses). Un movimiento del peso de 5-10% afectaría el EBITDA de forma importante, dado que ${(exposure.usdRevenueShare * 100).toFixed(0)}% de los ingresos está denominado en USD.`
      : `Net USD exposure is currently ${fmtMXN(exposure.netUsdExposureMXN)} (TTM). A 5-10% peso move would swing EBITDA materially given ${(exposure.usdRevenueShare * 100).toFixed(0)}% of revenue is USD-denominated.`,
    evidence: es
      ? [
          `Participación de ingresos en USD: ${(exposure.usdRevenueShare * 100).toFixed(0)}%`,
          `Participación de gastos en USD: ${(exposure.usdExpenseShare * 100).toFixed(0)}%`,
          `Ingresos equivalentes en USD (12 meses): $${Math.round(exposure.revenueTtmUSDEquivalent).toLocaleString()}`,
        ]
      : [
          `USD revenue share: ${(exposure.usdRevenueShare * 100).toFixed(0)}%`,
          `USD expense share: ${(exposure.usdExpenseShare * 100).toFixed(0)}%`,
          `TTM USD-equivalent revenue: $${Math.round(exposure.revenueTtmUSDEquivalent).toLocaleString()}`,
        ],
    impact: es ? "Ver Inteligencia Cambiaria para el desglose completo del escenario." : "See FX Intelligence for full scenario breakdown.",
    risk: "Medium",
    confidence: 84,
    nextStep: es ? "Abrir el Laboratorio de Escenarios y simular un movimiento cambiario de ±10%." : "Open Scenario Lab and stress-test a ±10% FX move.",
  });

  if (topCustomer) {
    items.push({
      id: `${companyId}-dec-concentration`,
      title: es ? "Riesgo de concentración de clientes" : "Customer concentration risk",
      impactLabel: es ? `${(topCustomer.shareOfRevenue * 100).toFixed(0)}% de los ingresos` : `${(topCustomer.shareOfRevenue * 100).toFixed(0)}% of revenue`,
      why: es
        ? `${topCustomer.name} representa ${(topCustomer.shareOfRevenue * 100).toFixed(0)}% de los ingresos. Perder esta cuenta afectaría de forma importante el flujo de efectivo y el EBITDA.`
        : `${topCustomer.name} accounts for ${(topCustomer.shareOfRevenue * 100).toFixed(0)}% of revenue. Losing this account would materially impact cash flow and EBITDA.`,
      evidence: es
        ? [`Cliente desde ${topCustomer.since}`, `Segmento: ${topCustomer.segment}`]
        : [`Customer since ${topCustomer.since}`, `Segment: ${topCustomer.segment}`],
      impact: es
        ? `Ingresos en riesgo: ${fmtMXN(kpis.revenueTtmMXN * topCustomer.shareOfRevenue)}.`
        : `Revenue at risk: ${fmtMXN(kpis.revenueTtmMXN * topCustomer.shareOfRevenue)}.`,
      risk: topCustomer.shareOfRevenue > 0.35 ? "High" : "Medium",
      confidence: 90,
      nextStep: es ? "Priorizar una revisión de la cuenta y diversificar la cartera de clientes." : "Prioritize account health check and diversify pipeline.",
    });
  }

  if (bestTaxScenario) {
    items.push({
      id: `${companyId}-dec-tax`,
      title: es ? "Oportunidad de planeación fiscal" : "Tax planning opportunity",
      impactLabel: fmtMXN(Math.abs(bestTaxScenario.estimatedTaxImpactMXN)),
      why: bestTaxScenario.description,
      evidence: es
        ? [`Confianza: ${bestTaxScenario.confidence}%`, `Riesgo: ${bestTaxScenario.risk}`]
        : [`Confidence: ${bestTaxScenario.confidence}%`, `Risk: ${bestTaxScenario.risk}`],
      impact: es
        ? `Impacto fiscal estimado de ${fmtMXN(bestTaxScenario.estimatedTaxImpactMXN)}. Requiere revisión de un profesional fiscal calificado.`
        : `Estimated tax impact of ${fmtMXN(bestTaxScenario.estimatedTaxImpactMXN)}. Requires review by a qualified tax professional.`,
      risk: bestTaxScenario.risk,
      confidence: bestTaxScenario.confidence,
      nextStep: es ? "Abrir Inteligencia Fiscal para comparar todos los escenarios." : "Open Tax Intelligence to compare all scenarios.",
    });
  }

  if (kpis.cashMXN > kpis.payrollTtmMXN * 0.5) {
    items.push({
      id: `${companyId}-dec-cash`,
      title: es ? "Optimización de efectivo" : "Cash optimization",
      impactLabel: es
        ? `${fmtMXN(kpis.cashMXN - kpis.payrollTtmMXN * 0.35)} de efectivo excedente`
        : `${fmtMXN(kpis.cashMXN - kpis.payrollTtmMXN * 0.35)} excess cash`,
      why: es
        ? "El saldo de efectivo está muy por encima del colchón operativo necesario para cubrir nómina y costos fijos."
        : "Cash balance is well above the operating buffer needed to cover payroll and fixed costs.",
      evidence: es ? [`Efectivo actual: ${fmtMXN(kpis.cashMXN)}`] : [`Current cash: ${fmtMXN(kpis.cashMXN)}`],
      impact: es ? "El efectivo ocioso no genera un retorno significativo y pierde valor frente a la inflación." : "Idle cash earns no meaningful return and loses value to inflation.",
      risk: "Low",
      confidence: 75,
      nextStep: es ? "Evaluar una inversión de corto plazo (por ejemplo, CETES)." : "Evaluate a short-duration treasury allocation.",
    });
  }

  return items
    .sort((a, b) => b.confidence - a.confidence)
    .map((item, i) => ({ ...item, rank: i + 1 }));
}
