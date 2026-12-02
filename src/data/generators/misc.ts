import { Rng } from "@/lib/prng";
import type {
  Bilingual,
  DataSourceStatus,
  DecisionMemoryEntry,
  LocationScore,
  OpportunityRadarItem,
} from "@/domain/types";
import { APP_NOW } from "@/data/now";

export function generateDataSources(): DataSourceStatus[] {
  return [
    { id: "src-bank", name: "Bank API — BBVA Business", category: "Bank API", status: "Connected", lastSyncSeconds: 21, confidence: "High" },
    { id: "src-fx", name: "FX Provider — OpenExchange", category: "FX Provider", status: "Connected", lastSyncSeconds: 5, confidence: "High" },
    { id: "src-payroll", name: "Payroll — Runa", category: "Payroll", status: "Delayed", lastSyncSeconds: 7260, confidence: "Medium" },
    { id: "src-accounting", name: "Accounting — Contpaqi", category: "Accounting", status: "Connected", lastSyncSeconds: 94, confidence: "High" },
    { id: "src-crm", name: "CRM — HubSpot", category: "CRM", status: "Connected", lastSyncSeconds: 142, confidence: "High" },
    { id: "src-cloud", name: "Cloud Billing — AWS Cost Explorer", category: "Cloud Billing", status: "Connected", lastSyncSeconds: 58, confidence: "High" },
    { id: "src-tax", name: "Tax Authority — SAT e.Firma Feed", category: "Tax Authority", status: "Disconnected", lastSyncSeconds: 51_840, confidence: "Low" },
  ];
}

// Bilingual — both languages ship in the seed bundle; the page picks one via
// lib/i18n/bilingual.ts#pick() since the request's locale isn't known when the
// seed is generated. Only one company exists, so no per-company override map is
// needed anymore.
const DECISION_MEMORY: Omit<DecisionMemoryEntry, "id" | "companyId">[] = [
  {
    decision: {
      en: "Expand from the original El Médano (Cabo San Lucas) location to a 9-branch group",
      es: "Expandir desde la ubicación original de El Médano (Cabo San Lucas) hasta un grupo de 9 sucursales",
    },
    date: "2024-02-14",
    reason: {
      en: "Strong repeat-tourist traffic and hotel-concierge referrals at the flagship location supported expansion across the Los Cabos corridor, La Paz, Loreto, and Todos Santos",
      es: "El fuerte tráfico de turistas recurrentes y las referencias de concierges de hotel en la sucursal insignia respaldaron la expansión a lo largo del corredor de Los Cabos, La Paz, Loreto y Todos Santos",
    },
    expectedOutcome: {
      en: "Reach 9 operating branches within 24 months of the first expansion decision",
      es: "Alcanzar 9 sucursales operando dentro de los 24 meses posteriores a la primera decisión de expansión",
    },
    actualOutcome: {
      en: "9th branch (Pescadero) opened on schedule; 8 of 9 locations are profitable, with El Centenario the one exception",
      es: "La 9ª sucursal (Pescadero) abrió según lo planeado; 8 de las 9 ubicaciones son rentables, con El Centenario como la única excepción",
    },
    result: "PARTIAL",
  },
  {
    decision: {
      en: "Add a dedicated hotel-breakfast partnership program for boutique properties",
      es: "Agregar un programa dedicado de alianzas de desayuno hotelero para propiedades boutique",
    },
    date: "2025-01-20",
    reason: {
      en: "Several boutique hotels near the flagship location lack in-house breakfast service",
      es: "Varios hoteles boutique cerca de la sucursal insignia no cuentan con servicio de desayuno propio",
    },
    expectedOutcome: {
      en: "+MXN 420,000/year in incremental catering revenue",
      es: "+MXN 420,000/año en ingresos incrementales de catering",
    },
    actualOutcome: {
      en: "+MXN 385,000/year — one partner hotel closed for renovation mid-year",
      es: "+MXN 385,000/año — un hotel socio cerró por renovación a mitad de año",
    },
    result: "PARTIAL",
  },
  {
    decision: {
      en: "Switch point-of-sale and online ordering to Clip across all branches",
      es: "Cambiar el punto de venta y los pedidos en línea a Clip en todas las sucursales",
    },
    date: "2025-05-30",
    reason: {
      en: "Previous POS system lacked multi-branch reporting, making it hard to compare location performance",
      es: "El sistema de punto de venta anterior carecía de reportes multi-sucursal, lo que dificultaba comparar el desempeño entre ubicaciones",
    },
    expectedOutcome: {
      en: "Same-day visibility into per-branch sales and food cost",
      es: "Visibilidad el mismo día de las ventas y el costo de alimentos por sucursal",
    },
    actualOutcome: {
      en: "Rolled out on schedule; manager reporting time dropped from 2 days to same-day",
      es: "Implementado según lo planeado; el tiempo de reporte de los gerentes bajó de 2 días a el mismo día",
    },
    result: "SUCCESS",
  },
  {
    decision: {
      en: "Run a local promotion and refresh the patio at El Centenario (La Paz)",
      es: "Lanzar una promoción local y renovar la terraza de El Centenario (La Paz)",
    },
    date: "2026-07-08",
    reason: {
      en: "A competing café opened two blocks away and street construction cut foot traffic; branch revenue has declined for three straight months",
      es: "Una cafetería competidora abrió a dos cuadras y la construcción en la calle redujo el tráfico peatonal; los ingresos de la sucursal han bajado durante tres meses consecutivos",
    },
    expectedOutcome: {
      en: "Stabilize El Centenario's monthly revenue and stop the decline within one quarter",
      es: "Estabilizar los ingresos mensuales de El Centenario y detener la caída en un trimestre",
    },
    actualOutcome: {
      en: "Too early to call — promotion just launched, first results expected next month",
      es: "Aún es pronto para saberlo — la promoción acaba de lanzarse, se esperan los primeros resultados el próximo mes",
    },
    result: "PENDING",
  },
  {
    decision: {
      en: 'Add a service-speed training module after a run of "slow service" complaints in reviews',
      es: 'Agregar un módulo de capacitación en velocidad de servicio tras una serie de quejas de "servicio lento" en las reseñas',
    },
    date: "2026-03-12",
    reason: {
      en: "Google and TripAdvisor reviews flagged wait times during the winter high season, especially at the flagship and Marina branches",
      es: "Las reseñas de Google y TripAdvisor señalaron tiempos de espera durante la temporada alta de invierno, especialmente en las sucursales insignia y Marina",
    },
    expectedOutcome: {
      en: "Cut average weekend brunch wait time and improve the average review rating by 0.2-0.3 stars",
      es: "Reducir el tiempo de espera promedio del brunch de fin de semana y mejorar la calificación promedio de reseñas en 0.2-0.3 estrellas",
    },
    actualOutcome: {
      en: "Weekend wait times improved; average rating held steady rather than climbing — kitchen throughput remains the real bottleneck",
      es: "Los tiempos de espera de fin de semana mejoraron; la calificación promedio se mantuvo estable en lugar de subir — la capacidad de la cocina sigue siendo el verdadero cuello de botella",
    },
    result: "PARTIAL",
  },
  {
    decision: {
      en: "Absorb a coffee bean price increase instead of raising menu prices",
      es: "Absorber un aumento en el precio del grano de café en lugar de subir los precios del menú",
    },
    date: "2026-01-15",
    reason: {
      en: "The main roaster passed through a supply-driven cost increase; menu prices had already gone up twice in the prior 18 months",
      es: "El tostador principal trasladó un aumento de costo por temas de abasto; los precios del menú ya habían subido dos veces en los 18 meses anteriores",
    },
    expectedOutcome: {
      en: "Protect customer perception of value during peak tourist season, accept a temporary margin hit",
      es: "Proteger la percepción de valor de los clientes durante la temporada alta turística, aceptando un golpe temporal al margen",
    },
    actualOutcome: {
      en: "Coffee-related gross margin dipped as expected for one quarter; no negative review mentions of pricing since the decision",
      es: "El margen bruto relacionado con café bajó como se esperaba durante un trimestre; no hubo menciones negativas de precios en reseñas desde la decisión",
    },
    result: "SUCCESS",
  },
];

export function generateDecisionMemory(companyId: string): DecisionMemoryEntry[] {
  return DECISION_MEMORY.map((e, i) => ({ ...e, id: `${companyId}-mem-${i + 1}`, companyId }));
}

// Prospective expansion markets for a Baja California Sur café/restaurant group —
// one remaining BCS town plus established Mexican food-tourism destinations, not the
// generic international tax-haven comparison a multinational holding would use.
export function generateLocationScores(): LocationScore[] {
  const rows: Omit<LocationScore, "overallScore">[] = [
    { location: "Ensenada", country: "Mexico", taxEnvironment: 76, laborCost: 70, talentAvailability: 68, operatingCost: 74, currencyStability: 78, regulatoryComplexity: 65, businessRisk: 74 },
    { location: "Tijuana", country: "Mexico", taxEnvironment: 74, laborCost: 55, talentAvailability: 80, operatingCost: 62, currencyStability: 60, regulatoryComplexity: 68, businessRisk: 70 },
    { location: "Mulegé", country: "Mexico", taxEnvironment: 80, laborCost: 85, talentAvailability: 45, operatingCost: 88, currencyStability: 42, regulatoryComplexity: 78, businessRisk: 60 },
    { location: "Mérida", country: "Mexico", taxEnvironment: 79, laborCost: 78, talentAvailability: 74, operatingCost: 80, currencyStability: 82, regulatoryComplexity: 74, businessRisk: 85 },
    { location: "Puerto Vallarta", country: "Mexico", taxEnvironment: 68, laborCost: 52, talentAvailability: 82, operatingCost: 55, currencyStability: 92, regulatoryComplexity: 60, businessRisk: 76 },
    { location: "San Miguel de Allende", country: "Mexico", taxEnvironment: 71, laborCost: 60, talentAvailability: 70, operatingCost: 58, currencyStability: 85, regulatoryComplexity: 66, businessRisk: 80 },
    { location: "Playa del Carmen", country: "Mexico", taxEnvironment: 65, laborCost: 48, talentAvailability: 78, operatingCost: 50, currencyStability: 90, regulatoryComplexity: 58, businessRisk: 68 },
  ];
  const weights = {
    taxEnvironment: 0.2,
    laborCost: 0.15,
    talentAvailability: 0.2,
    operatingCost: 0.15,
    currencyStability: 0.1,
    regulatoryComplexity: 0.1,
    businessRisk: 0.1,
  } as const;
  return rows.map((r) => ({
    ...r,
    overallScore: Math.round(
      Object.entries(weights).reduce((sum, [k, w]) => sum + r[k as keyof typeof weights] * w, 0)
    ),
  }));
}

function bi(en: string, es: string): Bilingual {
  return { en, es };
}

export function generateOpportunityRadar(): OpportunityRadarItem[] {
  return [
    {
      id: "opp-1",
      title: bi("Boutique café for sale — Todos Santos surf district", "Cafetería boutique en venta — zona surfista de Todos Santos"),
      category: bi("Café / Acquisition", "Café / Adquisición"),
      revenue: 2_100_000,
      ebitdaMargin: 0.16,
      askingPrice: 2_600_000,
      aiScore: 81,
      currency: "MXN",
      reasons: [
        bi(
          "5 minutes from the existing Pescadero branch — shared supply runs and staffing possible",
          "A 5 minutos de la sucursal existente de Pescadero — posible compartir abastecimiento y personal"
        ),
        bi(
          "Owner retiring, motivated seller open to a 12-month transition period",
          "El dueño se retira, vendedor motivado y abierto a un periodo de transición de 12 meses"
        ),
        bi(
          "Below-market EBITDA multiple (3.4x) reflects underinvestment in marketing, not the space itself",
          "El múltiplo de EBITDA por debajo del mercado (3.4x) refleja falta de inversión en marketing, no un problema del local"
        ),
      ],
    },
    {
      id: "opp-2",
      title: bi("Prime retail space — Plaza Bahía, San José del Cabo", "Local comercial preferente — Plaza Bahía, San José del Cabo"),
      category: bi("Real Estate / New Branch", "Bienes Raíces / Nueva Sucursal"),
      revenue: 0,
      ebitdaMargin: 0,
      askingPrice: 1_450_000,
      aiScore: 76,
      currency: "MXN",
      reasons: [
        bi(
          "Corner unit with outdoor seating in a plaza anchored by two boutique hotels",
          "Local de esquina con terraza en una plaza anclada por dos hoteles boutique"
        ),
        bi(
          "Foot traffic profile similar to the Puerto Los Cabos branch, which is outperforming plan",
          "Perfil de tráfico peatonal similar al de la sucursal de Puerto Los Cabos, que está superando el plan"
        ),
        bi(
          "Landlord offering 3 months free on a 5-year lease — below the group's average build-out payback period",
          "El arrendador ofrece 3 meses gratis en un contrato de 5 años — por debajo del periodo promedio de recuperación de inversión del grupo"
        ),
      ],
    },
    {
      id: "opp-3",
      title: bi("Local coffee roastery — La Paz", "Tostador de café local — La Paz"),
      category: bi("Vertical Integration", "Integración Vertical"),
      revenue: 3_400_000,
      ebitdaMargin: 0.22,
      askingPrice: 4_100_000,
      aiScore: 72,
      currency: "MXN",
      reasons: [
        bi(
          "Currently the group's second-largest bean supplier by volume — owning it locks in cost and quality",
          "Actualmente es el segundo proveedor de grano más grande del grupo por volumen — adquirirlo asegura costo y calidad"
        ),
        bi(
          "Existing wholesale contracts with 6 other BCS cafés would come with the acquisition",
          "La adquisición incluiría contratos mayoristas existentes con otras 6 cafeterías de BCS"
        ),
        bi(
          "Would reduce London Bistro Café's own coffee COGS by an estimated 8-12%",
          "Reduciría el costo de café de London Bistro Café en un estimado de 8-12%"
        ),
      ],
    },
    {
      id: "opp-4",
      title: bi("Exclusive breakfast concession — boutique hotel, Todos Santos", "Concesión exclusiva de desayunos — hotel boutique, Todos Santos"),
      category: bi("Hospitality Partnership", "Alianza de Hospitalidad"),
      revenue: 980_000,
      ebitdaMargin: 0.28,
      askingPrice: 0,
      aiScore: 68,
      currency: "MXN",
      reasons: [
        bi(
          "24-room boutique hotel with no in-house restaurant, currently sending guests to a competitor",
          "Hotel boutique de 24 habitaciones sin restaurante propio, actualmente envía a sus huéspedes con la competencia"
        ),
        bi(
          "3-year exclusive concession agreement, revenue-share structure (no acquisition cost)",
          "Acuerdo de concesión exclusiva de 3 años, estructura de reparto de ingresos (sin costo de adquisición)"
        ),
        bi(
          "Similar structure to the existing Riu Hotels Breakfast Partnership, which is the group's largest account",
          "Estructura similar a la alianza existente con Riu Hotels Breakfast Partnership, la cuenta más grande del grupo"
        ),
      ],
    },
  ];
}

export function nowLabel(): string {
  return APP_NOW.toISOString();
}

export function seededJitter(key: string, spread = 0.02): number {
  const rng = new Rng(key);
  return 1 + rng.gaussian(0, spread);
}
