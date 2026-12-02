import type { CharitableEvent, TaxScenario } from "@/domain/types";
import { companyKPIs } from "@/services/financial";
import { repository } from "@/data/repository";
import { APP_NOW } from "@/data/now";
import type { Locale } from "@/lib/i18n/locale";

// Simplified Mexico corporate tax assumptions used purely to make demo numbers
// internally consistent. Not tax advice — see disclaimers on every scenario card.
const ISR_CORPORATE_RATE = 0.3; // Mexico ISR statutory rate
const IVA_RATE = 0.16;
// Donations to a SAT-registered "donataria autorizada" are deductible up to 7% of the
// taxpayer's prior fiscal year taxable profit (4% if donated directly to government
// entities). We model the general 7% nonprofit case.
const DONATION_DEDUCTIBILITY_CAP_PCT = 0.07;

export interface TaxPosition {
  companyId: string;
  taxableIncomeEstimateMXN: number;
  estimatedAnnualISRMXN: number;
  effectiveRatePct: number;
  ivaCollectedEstimateMXN: number;
}

export function currentTaxPosition(companyId: string): TaxPosition {
  const kpis = companyKPIs(companyId);
  const taxableIncomeEstimateMXN = Math.max(0, kpis.ebitdaTtmMXN - kpis.capexTtmMXN * 0.1);
  const estimatedAnnualISRMXN = taxableIncomeEstimateMXN * ISR_CORPORATE_RATE;
  return {
    companyId,
    taxableIncomeEstimateMXN,
    estimatedAnnualISRMXN,
    effectiveRatePct: kpis.revenueTtmMXN ? estimatedAnnualISRMXN / kpis.revenueTtmMXN : 0,
    ivaCollectedEstimateMXN: kpis.revenueTtmMXN * IVA_RATE,
  };
}

function fmtMXNInline(n: number, es: boolean): string {
  return es ? `MXN ${Math.round(n).toLocaleString("es-MX")}` : `MXN ${Math.round(n).toLocaleString("en-US")}`;
}

export function taxScenarios(companyId: string, lang: Locale = "en"): TaxScenario[] {
  const es = lang === "es";
  const kpis = companyKPIs(companyId);
  const position = currentTaxPosition(companyId);
  const company = repository.company(companyId);

  const scenarios: TaxScenario[] = [
    {
      id: `${companyId}-tax-equipment`,
      companyId,
      name: es ? "Escenario A — Acelerar compras de equipo en este ejercicio fiscal" : "Scenario A — Accelerate equipment purchases this fiscal year",
      description: es
        ? "Adelantar el capex de equipo planeado al ejercicio fiscal actual para aplicar la deducción inmediata bajo las reglas de depreciación acelerada de México para activos calificados."
        : "Bring forward planned hardware/equipment capex into the current fiscal year to apply immediate deduction under Mexico's accelerated depreciation rules for qualifying assets.",
      estimatedTaxImpactMXN: -Math.round(kpis.capexTtmMXN * 0.3 * ISR_CORPORATE_RATE),
      cashImpactMXN: -Math.round(kpis.capexTtmMXN * 0.4),
      operationalImpact: es
        ? "Requiere un desembolso de efectivo este año; los activos deben estar en operación antes de fin de año para calificar."
        : "Requires cash outlay this year; assets must be placed in service before year-end to qualify.",
      risk: "Low",
      confidence: 82,
    },
    {
      id: `${companyId}-tax-opex`,
      companyId,
      name: es ? "Escenario B — Aumentar los gastos operativos deducibles" : "Scenario B — Increase deductible operating expenses",
      description: es
        ? "Formalizar gastos deducibles actualmente poco documentados (capacitación, apoyos de home office, desarrollo profesional) con facturación CFDI adecuada para aumentar la base deducible."
        : "Formalize currently under-documented deductible expenses (training, home-office stipends, professional development) with proper CFDI invoicing to increase the deductible base.",
      estimatedTaxImpactMXN: -Math.round(kpis.revenueTtmMXN * 0.015 * ISR_CORPORATE_RATE),
      cashImpactMXN: -Math.round(kpis.revenueTtmMXN * 0.015),
      operationalImpact: es
        ? "Requiere actualizar la política de gastos y disciplina de facturación en todo el equipo."
        : "Requires updated expense policy and invoicing discipline across the team.",
      risk: "Low",
      confidence: 76,
    },
    {
      id: `${companyId}-tax-structure`,
      companyId,
      name: es ? "Escenario C — Separar una entidad tenedora de bienes raíces y equipo" : "Scenario C — Separate a real-estate & equipment holding entity",
      description: es
        ? `Mover el equipo de cocina, las mejoras a locales arrendados y los bienes raíces de ${company.name} a una entidad tenedora distinta que renta de vuelta a la entidad operativa — una estructura común en grupos de restaurantes y cafeterías con varias sucursales que aísla la responsabilidad por ubicación y optimiza el momento de la depreciación.`
        : `Move ${company.name}'s kitchen equipment, leasehold improvements, and real estate into a distinct holding entity that leases back to the operating entity — a common structure for multi-location restaurant and café groups that isolates liability location-by-location and optimizes depreciation timing.`,
      operationalImpact: es
        ? "Requiere un contrato de arrendamiento entre entidades y actualizar la contabilidad de activos fijos; costo legal moderado de constitución."
        : "Requires a lease agreement between entities and updated fixed-asset accounting; moderate legal setup cost.",
      risk: "Medium",
      confidence: 63,
      estimatedTaxImpactMXN: -Math.round(position.estimatedAnnualISRMXN * 0.08),
      cashImpactMXN: -180_000,
    },
    {
      id: `${companyId}-tax-jurisdiction`,
      companyId,
      name: es
        ? "Escenario D — Programar la siguiente apertura de sucursal para maximizar la deducción del primer año"
        : "Scenario D — Time the next branch build-out for maximum first-year deduction",
      description: es
        ? `Concentrar las mejoras al local y el equipo de cocina de la siguiente nueva sucursal de ${company.name} en un solo ejercicio fiscal en lugar de repartir la obra entre dos, para maximizar la depreciación acelerada del primer año.`
        : `Front-load leasehold improvements and kitchen equipment for ${company.name}'s next new location into a single fiscal year instead of spreading the build-out across two, to maximize first-year accelerated depreciation.`,
      operationalImpact: es
        ? "Requiere coordinar el calendario de construcción con el cierre del ejercicio fiscal; implica algo de costo financiero adicional por pagar más rápido a los contratistas."
        : "Requires coordinating the construction/build-out timeline with fiscal year-end; some added financing cost from paying contractors faster.",
      risk: "Medium",
      confidence: 60,
      estimatedTaxImpactMXN: -Math.round(position.estimatedAnnualISRMXN * 0.12),
      cashImpactMXN: -350_000,
    },
    {
      id: `${companyId}-tax-donation`,
      companyId,
      name: es ? "Escenario E — Donativo a una organización sin fines de lucro autorizada" : "Scenario E — Charitable donation to an authorized nonprofit",
      description: es
        ? `Donar a una "donataria autorizada" registrada ante el SAT antes del cierre del ejercicio fiscal — deducible hasta el ${(DONATION_DEDUCTIBILITY_CAP_PCT * 100).toFixed(0)}% de la utilidad gravable del año anterior (~${fmtMXNInline(position.taxableIncomeEstimateMXN * DONATION_DEDUCTIBILITY_CAP_PCT, true)}). Más allá del beneficio fiscal, patrocinar una causa local es una forma visible de generar buena voluntad en la comunidad. Ver ejemplos de eventos abajo.`
        : `Donate to a SAT-registered "donataria autorizada" before fiscal year-end — deductible up to ${(DONATION_DEDUCTIBILITY_CAP_PCT * 100).toFixed(0)}% of last year's taxable profit (~${fmtMXNInline(position.taxableIncomeEstimateMXN * DONATION_DEDUCTIBILITY_CAP_PCT, false)}). Beyond the tax benefit, sponsoring a local cause is a visible way to build community goodwill. See example events below.`,
      estimatedTaxImpactMXN: -Math.round(position.taxableIncomeEstimateMXN * 0.03 * ISR_CORPORATE_RATE),
      cashImpactMXN: -Math.round(position.taxableIncomeEstimateMXN * 0.03),
      operationalImpact: es
        ? "Requiere un recibo de donativo oficial (CFDI de donativo) de una donataria autorizada por el SAT, emitido antes del 31 de diciembre para contar en este ejercicio fiscal."
        : "Requires an official donation receipt (CFDI de donativo) from a SAT-registered donataria autorizada, issued before December 31 to count toward this fiscal year.",
      risk: "Low",
      confidence: 88,
    },
  ];

  return scenarios;
}

interface CharityTemplate {
  name: string;
  organization: string;
  cause: { en: string; es: string };
  eventType: CharitableEvent["eventType"];
  daysFromNow: number | null; // null = ongoing / no fixed date
  location: string;
  description: { en: string; es: string };
  donationPctOfTaxableIncome: number;
}

// London Bistro Café operates exclusively in Los Cabos / Baja California Sur, so the
// charity slate is local to that region rather than a generic nationwide list.
const CHARITY_EVENT_TEMPLATES: CharityTemplate[] = [
  {
    name: "Cena de Gala Manos Unidas Los Cabos",
    organization: "Fundación Los Cabos",
    cause: { en: "Community development", es: "Desarrollo comunitario" },
    eventType: "Gala Dinner",
    daysFromNow: 40,
    location: "Cabo San Lucas, BCS",
    description: {
      en: "Annual fundraising dinner supporting community development programs across the Los Cabos municipality.",
      es: "Cena anual de recaudación de fondos que apoya programas de desarrollo comunitario en todo el municipio de Los Cabos.",
    },
    donationPctOfTaxableIncome: 0.012,
  },
  {
    name: "Torneo de Golf Benéfico Cabo Kids",
    organization: "Cruz Roja Mexicana — Delegación Los Cabos",
    cause: { en: "Emergency & health services", es: "Servicios de emergencia y salud" },
    eventType: "Golf Tournament",
    daysFromNow: 25,
    location: "Querencia Golf Club, San José del Cabo",
    description: {
      en: "Corporate-sponsored tournament funding ambulance operations and emergency response equipment in Los Cabos.",
      es: "Torneo patrocinado por empresas que financia operaciones de ambulancias y equipo de respuesta a emergencias en Los Cabos.",
    },
    donationPctOfTaxableIncome: 0.018,
  },
  {
    name: "Carrera 5K/10K Corriendo por Los Cabos",
    organization: "Casa Hogar Los Cabos",
    cause: { en: "Child welfare", es: "Bienestar infantil" },
    eventType: "Charity Run",
    daysFromNow: 65,
    location: "Cabo San Lucas, BCS",
    description: {
      en: "Community run funding shelter and educational programs for children in Los Cabos.",
      es: "Carrera comunitaria que financia programas de albergue y educación para niños en Los Cabos.",
    },
    donationPctOfTaxableIncome: 0.006,
  },
  {
    name: "Subasta Benéfica Herradura de Plata",
    organization: "Fundación Herradura de Plata",
    cause: { en: "Education", es: "Educación" },
    eventType: "Charity Auction",
    daysFromNow: 95,
    location: "Los Cabos Convention Center",
    description: {
      en: "Fundraising auction supporting scholarships and school infrastructure across Baja California Sur.",
      es: "Subasta de recaudación de fondos que apoya becas e infraestructura escolar en Baja California Sur.",
    },
    donationPctOfTaxableIncome: 0.015,
  },
  {
    name: "Programa de Donación Directa",
    organization: "Banco de Alimentos de Baja California Sur",
    cause: { en: "Food security", es: "Seguridad alimentaria" },
    eventType: "Direct Donation",
    daysFromNow: null,
    location: "La Paz / Los Cabos corridor",
    description: {
      en: "Standing corporate-giving program funding food distribution across BCS — donate anytime, no event required.",
      es: "Programa permanente de donación empresarial que financia la distribución de alimentos en BCS — dona en cualquier momento, sin necesidad de evento.",
    },
    donationPctOfTaxableIncome: 0.01,
  },
];

export function charitableGivingOpportunities(companyId: string, lang: Locale = "en"): CharitableEvent[] {
  const es = lang === "es";
  const position = currentTaxPosition(companyId);

  return CHARITY_EVENT_TEMPLATES.map((t, i) => {
    const suggestedDonationMXN = Math.max(15_000, Math.round((position.taxableIncomeEstimateMXN * t.donationPctOfTaxableIncome) / 500) * 500);
    const date =
      t.daysFromNow === null
        ? "Ongoing"
        : (() => {
            const d = new Date(APP_NOW);
            d.setDate(d.getDate() + t.daysFromNow!);
            return d.toISOString().slice(0, 10);
          })();
    return {
      id: `${companyId}-charity-${i + 1}`,
      name: t.name,
      organization: t.organization,
      cause: es ? t.cause.es : t.cause.en,
      eventType: t.eventType,
      date,
      location: t.location,
      description: es ? t.description.es : t.description.en,
      suggestedDonationMXN,
      estimatedTaxSavingsMXN: Math.round(suggestedDonationMXN * ISR_CORPORATE_RATE),
    };
  });
}

export function donationDeductibilityCapMXN(companyId: string): number {
  return currentTaxPosition(companyId).taxableIncomeEstimateMXN * DONATION_DEDUCTIBILITY_CAP_PCT;
}
