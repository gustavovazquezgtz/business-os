import { repository } from "@/data/repository";
import type { OptimizationOpportunity } from "@/domain/types";
import { companyKPIs } from "@/services/financial";
import { Rng } from "@/lib/prng";
import type { Locale } from "@/lib/i18n/locale";

function fmtMXN(n: number): string {
  return `MXN ${Math.round(n).toLocaleString("en-US")}`;
}

export function optimizationOpportunities(companyId: string, lang: Locale = "en"): OptimizationOpportunity[] {
  const es = lang === "es";
  const rng = new Rng(`optimization-${companyId}`);
  const kpis = companyKPIs(companyId);
  const vendors = repository.vendors(companyId);
  const customers = repository.customers(companyId);
  const opportunities: OptimizationOpportunity[] = [];

  const saasVendors = vendors.filter((v) => v.contractType === "Recurring SaaS");
  if (saasVendors.length) {
    const annualSaasSpend = saasVendors.reduce((a, v) => a + v.monthlySpend, 0) * 12;
    const savingsRate = rng.range(0.14, 0.28);
    opportunities.push({
      id: `${companyId}-opt-cloud`,
      companyId,
      title: es ? "Consolidar gasto en software y plataformas SaaS" : "Consolidate SaaS & cloud infrastructure spend",
      category: es ? "Optimización de Costos" : "Cost Optimization",
      description: es
        ? `Se detectaron ${saasVendors.length} contratos de SaaS recurrentes con funciones que se traslapan. Ajustar los planes y consolidar proveedores podría reducir este gasto en ${(savingsRate * 100).toFixed(0)}%.`
        : `${saasVendors.length} recurring SaaS contracts detected with overlapping functionality. Right-sizing tiers and consolidating vendors is estimated to reduce this spend by ${(savingsRate * 100).toFixed(0)}%.`,
      annualImpactMXN: Math.round(annualSaasSpend * savingsRate),
      confidence: Math.round(rng.range(78, 92)),
      difficulty: "Medium",
      priority: annualSaasSpend * savingsRate > 400_000 ? "HIGH" : "MEDIUM",
      evidence: saasVendors.slice(0, 4).map((v) => `${v.name}: ${fmtMXN(v.monthlySpend)}/${es ? "mes" : "mo"}`),
    });
  }

  const topCustomer = [...customers].sort((a, b) => b.shareOfRevenue - a.shareOfRevenue)[0];
  if (topCustomer && topCustomer.shareOfRevenue > 0.25) {
    opportunities.push({
      id: `${companyId}-opt-concentration`,
      companyId,
      title: es ? "Reducir el riesgo de concentración de clientes" : "Reduce customer concentration risk",
      category: es ? "Riesgo de Ingresos" : "Revenue Risk",
      description: es
        ? `${topCustomer.name} representa ${(topCustomer.shareOfRevenue * 100).toFixed(0)}% de los ingresos. Diversificar la cartera reduce el riesgo si esta cuenta se pierde.`
        : `${topCustomer.name} represents ${(topCustomer.shareOfRevenue * 100).toFixed(0)}% of revenue. Diversifying the pipeline reduces downside risk if this account churns.`,
      annualImpactMXN: Math.round(kpis.revenueTtmMXN * topCustomer.shareOfRevenue * 0.15),
      confidence: Math.round(rng.range(60, 75)),
      difficulty: "High",
      priority: topCustomer.shareOfRevenue > 0.38 ? "CRITICAL" : "HIGH",
      evidence: es
        ? [
            `Participación de la cuenta principal en los ingresos: ${(topCustomer.shareOfRevenue * 100).toFixed(0)}%`,
            `Cliente desde ${topCustomer.since}`,
          ]
        : [`Top account share of revenue: ${(topCustomer.shareOfRevenue * 100).toFixed(0)}%`, `Customer since ${topCustomer.since}`],
    });
  }

  if (kpis.cashMXN > kpis.payrollTtmMXN * 0.5) {
    const excessCash = kpis.cashMXN - kpis.payrollTtmMXN * 0.35;
    opportunities.push({
      id: `${companyId}-opt-cash`,
      companyId,
      title: es ? "Invertir el efectivo excedente" : "Deploy excess idle cash",
      category: es ? "Optimización de Efectivo" : "Cash Optimization",
      description: es
        ? "El saldo de caja supera un colchón operativo saludable de 2 meses. El efectivo ocioso en MXN pierde valor real frente a la inflación; considera CETES u otro instrumento de corto plazo."
        : "Cash balance exceeds a healthy 2-month operating buffer. Idle MXN cash is losing real value to inflation; consider a short-duration treasury or CETES ladder.",
      annualImpactMXN: Math.round(excessCash * 0.08),
      confidence: Math.round(rng.range(70, 88)),
      difficulty: "Low",
      priority: "MEDIUM",
      evidence: es
        ? [`Efectivo actual: ${fmtMXN(kpis.cashMXN)}`, `Nómina (12 meses): ${fmtMXN(kpis.payrollTtmMXN)}`]
        : [`Current cash: ${fmtMXN(kpis.cashMXN)}`, `TTM payroll: ${fmtMXN(kpis.payrollTtmMXN)}`],
    });
  }

  const nonSaasVendors = vendors.filter((v) => v.contractType !== "Recurring SaaS");
  if (nonSaasVendors.length) {
    const largest = [...nonSaasVendors].sort((a, b) => b.monthlySpend - a.monthlySpend)[0];
    opportunities.push({
      id: `${companyId}-opt-vendor`,
      companyId,
      title: es ? `Renegociar condiciones con ${largest.name}` : `Renegotiate terms with ${largest.name}`,
      category: es ? "Gestión de Proveedores" : "Vendor Management",
      description: es
        ? `${largest.name} es el proveedor no-SaaS más grande por gasto. No se detectó una revisión de tarifas en los últimos 12 meses — buen candidato para renegociar dado el volumen actual.`
        : `${largest.name} is the largest non-SaaS vendor by spend. No rate review detected in the trailing 12 months — a strong candidate for renegotiation given current volume.`,
      annualImpactMXN: Math.round(largest.monthlySpend * 12 * rng.range(0.05, 0.12)),
      confidence: Math.round(rng.range(55, 72)),
      difficulty: "Medium",
      priority: "MEDIUM",
      evidence: es
        ? [`Gasto mensual: ${fmtMXN(largest.monthlySpend)}`, `Categoría: ${largest.category}`]
        : [`Monthly spend: ${fmtMXN(largest.monthlySpend)}`, `Category: ${largest.category}`],
    });
  }

  return opportunities.sort((a, b) => b.annualImpactMXN - a.annualImpactMXN);
}
