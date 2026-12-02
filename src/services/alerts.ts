import type { AlertItem, Employee } from "@/domain/types";
import { fxExposure, fxStats } from "@/services/fx";
import { companyKPIs } from "@/services/financial";
import { taxScenarios } from "@/services/tax";
import { attendanceSummary, wasteSummary } from "@/services/workforce";
import { menuPerformance } from "@/services/menu";
import { repository } from "@/data/repository";
import { APP_NOW } from "@/data/now";
import { formatPct } from "@/lib/format";
import { getDict } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locale";

function minutesAgo(n: number): string {
  return new Date(APP_NOW.getTime() - n * 60_000).toISOString();
}

function daysAgo(n: number): string {
  const d = new Date(APP_NOW);
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

function daysFromNow(n: number): string {
  const d = new Date(APP_NOW);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

interface Owner {
  ownerName: string;
  ownerRole: string;
  assignmentReason: string;
}

/** Picks the most senior active employee in the first matching department, falling
 *  back to Executive, then to whoever's most senior on the roster. Department names
 *  vary by industry (e.g. "Finance" doesn't exist at the restaurant), so this always
 *  degrades gracefully instead of assuming every company has every function. */
function pickDepartmentOwner(
  companyId: string,
  preferredDepartments: string[],
  reasonFor: (role: string, isFallback: boolean) => string,
  es: boolean
): Owner {
  const employees = repository.employees(companyId).filter((e) => e.status === "Active");
  const seniorityOf = (e: Employee) => e.monthlySalaryMXN;

  for (const dept of preferredDepartments) {
    const inDept = employees.filter((e) => e.department === dept);
    if (inDept.length) {
      const best = [...inDept].sort((a, b) => seniorityOf(b) - seniorityOf(a))[0];
      return { ownerName: best.name, ownerRole: best.role, assignmentReason: reasonFor(best.role, false) };
    }
  }
  const execs = employees.filter((e) => e.department === "Executive");
  if (execs.length) {
    const best = [...execs].sort((a, b) => seniorityOf(b) - seniorityOf(a))[0];
    return { ownerName: best.name, ownerRole: best.role, assignmentReason: reasonFor(best.role, true) };
  }
  const fallback = [...employees].sort((a, b) => seniorityOf(b) - seniorityOf(a))[0];
  return fallback
    ? { ownerName: fallback.name, ownerRole: fallback.role, assignmentReason: reasonFor(fallback.role, true) }
    : {
        ownerName: es ? "Sin asignar" : "Unassigned",
        ownerRole: "—",
        assignmentReason: es ? "No hay empleados activos registrados para esta empresa." : "No active employees on record for this company.",
      };
}

export function companyAlerts(companyId: string, lang: Locale = "en"): AlertItem[] {
  const es = lang === "es";
  const t = getDict(lang);
  const kpis = companyKPIs(companyId);
  const exposure = fxExposure(companyId);
  const fx90d = fxStats("90d");
  const customers = repository.customers(companyId);
  const topCustomer = [...customers].sort((a, b) => b.shareOfRevenue - a.shareOfRevenue)[0];
  const vendors = repository.vendors(companyId);
  const scenarios = taxScenarios(companyId, lang);
  const bestScenario = [...scenarios].sort((a, b) => a.estimatedTaxImpactMXN - b.estimatedTaxImpactMXN)[0];

  const alerts: AlertItem[] = [];
  const owner = (depts: string[], reasonFor: (role: string, isFallback: boolean) => string) => pickDepartmentOwner(companyId, depts, reasonFor, es);

  // --- FX ---------------------------------------------------------------
  const financeOwner = () =>
    owner(["Finance"], (role, fallback) =>
      es
        ? fallback
          ? `No hay una función de Finanzas dedicada — se asignó a ${role}, quien toma las decisiones de presupuesto.`
          : `${role} da seguimiento a la exposición cambiaria y las decisiones de cobertura.`
        : fallback
          ? `No dedicated Finance function — routed to ${role}, who owns budget decisions.`
          : `${role} owns FX exposure monitoring and hedging decisions.`
    );

  alerts.push({
    id: `${companyId}-alert-fx`,
    companyId,
    type: "FX",
    severity: Math.abs(fx90d.changeYtdPct) > 0.03 ? "warning" : "info",
    title: es
      ? `El USD/MXN se movió ${formatPct(fx90d.changeYtdPct)} en los últimos 90 días`
      : `USD/MXN moved ${formatPct(fx90d.changeYtdPct)} over the last 90 days`,
    detail: es
      ? `La exposición neta a USD es MXN ${Math.round(exposure.netUsdExposureMXN).toLocaleString()}. Volatilidad (90d): ${(fx90d.stdevPct * 100).toFixed(1)}%.`
      : `Net USD exposure is MXN ${Math.round(exposure.netUsdExposureMXN).toLocaleString()}. Volatility (90d): ${(fx90d.stdevPct * 100).toFixed(1)}%.`,
    timestamp: minutesAgo(4),
    date: daysAgo(0),
    isDeadline: false,
    ...financeOwner(),
  });

  // --- Revenue trend (Financial) -----------------------------------------
  if (kpis.revenueMomPct < -0.03) {
    alerts.push({
      id: `${companyId}-alert-revenue`,
      companyId,
      type: "Financial",
      severity: "warning",
      title: es
        ? `Los ingresos bajaron ${(Math.abs(kpis.revenueMomPct) * 100).toFixed(1)}% respecto al mes anterior`
        : `Revenue down ${(Math.abs(kpis.revenueMomPct) * 100).toFixed(1)}% month-over-month`,
      detail: es
        ? "Investigar la pérdida de clientes o retrasos en ventas antes de que se agrave en el próximo trimestre."
        : "Investigate deal slippage or customer churn before it compounds into next quarter.",
      timestamp: minutesAgo(22),
      date: daysAgo(1),
      isDeadline: false,
      ...owner(["Finance"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} ante la falta de una función de Finanzas dedicada.`
            : `${role} da seguimiento a la proyección de ingresos y análisis de variaciones.`
          : fb
            ? `Routed to ${role} in the absence of a dedicated Finance function.`
            : `${role} owns revenue forecasting and variance analysis.`
      ),
    });
  } else {
    alerts.push({
      id: `${companyId}-alert-revenue`,
      companyId,
      type: "Financial",
      severity: "info",
      title: es
        ? `Los ingresos muestran una tendencia de ${formatPct(kpis.revenueMomPct)} respecto al mes anterior`
        : `Revenue trending ${formatPct(kpis.revenueMomPct)} month-over-month`,
      detail: es
        ? "El impulso se mantiene saludable respecto al promedio de los últimos 12 meses."
        : "Momentum remains healthy relative to trailing 12-month average.",
      timestamp: minutesAgo(22),
      date: daysAgo(1),
      isDeadline: false,
      ...owner(["Finance"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} para dar visibilidad.`
            : `${role} da seguimiento mensual para el reporte a dirección.`
          : fb
            ? `Routed to ${role} for visibility.`
            : `${role} tracks this monthly for the board deck.`
      ),
    });
  }

  // --- Customer concentration (Risk) ---------------------------------------
  if (topCustomer && topCustomer.shareOfRevenue > 0.25) {
    alerts.push({
      id: `${companyId}-alert-concentration`,
      companyId,
      type: "Risk",
      severity: topCustomer.shareOfRevenue > 0.4 ? "critical" : "warning",
      title: es ? "Aumentó la concentración de clientes" : "Customer concentration increased",
      detail: es
        ? `${topCustomer.name} ahora representa ${(topCustomer.shareOfRevenue * 100).toFixed(0)}% de los ingresos. Perder esta cuenta afectaría de forma importante el flujo de efectivo.`
        : `${topCustomer.name} now represents ${(topCustomer.shareOfRevenue * 100).toFixed(0)}% of revenue. Losing this account would materially impact cash flow.`,
      timestamp: minutesAgo(58),
      date: daysAgo(2),
      isDeadline: false,
      ...owner(["Operations", "Executive"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} para dar seguimiento a la cuenta.`
            : `${role} es responsable de esta relación.`
          : fb
            ? `Routed to ${role} for account follow-up.`
            : `${role} owns this partnership relationship.`
      ),
    });
  }

  // --- Tax filing deadline -------------------------------------------------
  alerts.push({
    id: `${companyId}-alert-tax`,
    companyId,
    type: "Tax",
    severity: "info",
    title: es ? "Se acerca la fecha límite de pago provisional de ISR del Q3" : "Q3 provisional ISR filing deadline approaching",
    detail: es
      ? "Pago estimado vence en 12 días según el calendario fiscal actual."
      : "Estimated payment due in 12 days based on the current fiscal calendar.",
    timestamp: minutesAgo(120),
    date: daysFromNow(12),
    isDeadline: true,
    ...owner(["Finance"], (role, fb) =>
      es
        ? fb
          ? `Asignado a ${role} — las declaraciones fiscales necesitan un responsable aunque no haya un puesto de Finanzas dedicado.`
          : `${role} es quien presenta oficialmente las declaraciones fiscales.`
        : fb
          ? `Routed to ${role} — statutory filings still need an owner even without a dedicated Finance hire.`
          : `${role} is the statutory filer of record for tax submissions.`
    ),
  });

  // --- Tax planning opportunity ---------------------------------------------
  if (bestScenario) {
    alerts.push({
      id: `${companyId}-alert-tax-opportunity`,
      companyId,
      type: "Tax",
      severity: "info",
      title: es
        ? `Oportunidad de planeación fiscal sin revisar por ~MXN ${Math.round(Math.abs(bestScenario.estimatedTaxImpactMXN)).toLocaleString()}`
        : `Unreviewed tax planning opportunity worth ~MXN ${Math.round(Math.abs(bestScenario.estimatedTaxImpactMXN)).toLocaleString()}`,
      detail: es
        ? `${bestScenario.name.replace(/^Escenario [A-Z] — /, "")} — ver Inteligencia Fiscal para el desglose completo del escenario.`
        : `${bestScenario.name.replace(/^Scenario [A-Z] — /, "")} — see Tax Intelligence for the full scenario breakdown.`,
      timestamp: minutesAgo(340),
      date: daysAgo(5),
      isDeadline: false,
      ownerName: es ? "Externo — Deloitte" : "External — Deloitte",
      ownerRole: es ? "Asesor Fiscal" : "Tax Advisor",
      assignmentReason: es
        ? "Los escenarios de planeación fiscal requieren revisión de un profesional fiscal externo calificado antes de tomar cualquier acción."
        : "Tax planning scenarios require review by a qualified external tax professional before any action is taken.",
    });
  }

  // --- Cloud / vendor spend threshold (Operational) -------------------------
  if (kpis.cloudSpendTtmMXN / 12 > 90_000) {
    alerts.push({
      id: `${companyId}-alert-cloud`,
      companyId,
      type: "Operational",
      severity: "warning",
      title: es ? "El gasto en la nube superó el umbral mensual" : "Cloud spending exceeded monthly threshold",
      detail: es
        ? `El gasto mensual en la nube es de MXN ${Math.round(kpis.cloudSpendTtmMXN / 12).toLocaleString()}, por encima del umbral de alerta de MXN 90,000.`
        : `Trailing monthly cloud spend is MXN ${Math.round(kpis.cloudSpendTtmMXN / 12).toLocaleString()}, above the MXN 90,000 alert threshold.`,
      timestamp: minutesAgo(6),
      date: daysAgo(0),
      isDeadline: false,
      ...owner(["Engineering", "Operations"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} — la función más cercana al gasto en infraestructura.`
            : `${role} administra la infraestructura y puede ajustar los recursos.`
          : fb
            ? `Routed to ${role} — closest function to infrastructure spend.`
            : `${role} owns infrastructure provisioning and can right-size resources.`
      ),
    });
  }

  // --- Largest vendor, no recent rate review (Operational) -------------------
  const nonSaasVendors = vendors.filter((v) => v.contractType !== "Recurring SaaS");
  const largestVendor = [...nonSaasVendors].sort((a, b) => b.monthlySpend - a.monthlySpend)[0];
  if (largestVendor) {
    alerts.push({
      id: `${companyId}-alert-vendor`,
      companyId,
      type: "Operational",
      severity: "info",
      title: es ? `El contrato de ${largestVendor.name} está pendiente de revisión de tarifa` : `${largestVendor.name} contract due for rate review`,
      detail: es
        ? `Proveedor no-SaaS más grande por gasto (MXN ${Math.round(largestVendor.monthlySpend).toLocaleString()}/mes, ${largestVendor.category}). No se detectó revisión de tarifa en los últimos 12 meses.`
        : `Largest non-SaaS vendor by spend (MXN ${Math.round(largestVendor.monthlySpend).toLocaleString()}/mo, ${largestVendor.category}). No rate review detected in the trailing 12 months.`,
      timestamp: minutesAgo(410),
      date: daysAgo(9),
      isDeadline: false,
      ...owner(["Operations", "Production", "Leasing"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} para dar seguimiento a compras.`
            : `${role} administra las relaciones con proveedores y renovación de contratos.`
          : fb
            ? `Routed to ${role} for procurement follow-up.`
            : `${role} owns vendor relationships and contract renewals.`
      ),
    });
  }

  // --- Cash: runway warning or excess-cash opportunity (Investment) ----------
  const monthlyBurn = (kpis.payrollTtmMXN + kpis.cloudSpendTtmMXN) / 12;
  const cashRunwayMonthsApprox = monthlyBurn > 0 ? kpis.cashMXN / monthlyBurn : Infinity;
  if (kpis.ebitdaMarginTtmPct < 0 && cashRunwayMonthsApprox < 6) {
    alerts.push({
      id: `${companyId}-alert-cash-runway`,
      companyId,
      type: "Financial",
      severity: "critical",
      title: es
        ? `Runway de efectivo menor a ${Math.max(1, Math.round(cashRunwayMonthsApprox))} meses al ritmo actual de gasto`
        : `Cash runway under ${Math.max(1, Math.round(cashRunwayMonthsApprox))} months at current burn`,
      detail: es
        ? `Efectivo de MXN ${Math.round(kpis.cashMXN).toLocaleString()} frente a un gasto mensual de MXN ${Math.round(monthlyBurn).toLocaleString()}.`
        : `Cash MXN ${Math.round(kpis.cashMXN).toLocaleString()} against a monthly burn of MXN ${Math.round(monthlyBurn).toLocaleString()}.`,
      timestamp: minutesAgo(15),
      date: daysAgo(0),
      isDeadline: false,
      ...owner(["Executive"], (role) =>
        es ? `${role} es responsable de las decisiones de financiamiento y runway en esta etapa.` : `${role} owns financing and runway decisions at this stage.`
      ),
    });
  } else if (kpis.cashMXN > monthlyBurn * 6) {
    alerts.push({
      id: `${companyId}-alert-excess-cash`,
      companyId,
      type: "Investment",
      severity: "info",
      title: es ? "Efectivo ocioso disponible para invertir" : "Excess idle cash available to deploy",
      detail: es
        ? `El saldo de efectivo (MXN ${Math.round(kpis.cashMXN).toLocaleString()}) supera un colchón operativo saludable — ver el Centro de Optimización para una estimación de inversión de tesorería.`
        : `Cash balance (MXN ${Math.round(kpis.cashMXN).toLocaleString()}) exceeds a healthy operating buffer — see Optimization Center for a treasury allocation estimate.`,
      timestamp: minutesAgo(500),
      date: daysAgo(6),
      isDeadline: false,
      ...owner(["Executive"], (role) =>
        es ? `${role} toma las decisiones de asignación de capital para el efectivo ocioso.` : `${role} makes capital-allocation decisions for idle cash.`
      ),
    });
  }

  // --- Receivables aging (Financial) -----------------------------------------
  const impliedArDays = kpis.revenueTtmMXN > 0 ? kpis.arMXN / (kpis.revenueTtmMXN / 365) : 0;
  if (impliedArDays > 45) {
    alerts.push({
      id: `${companyId}-alert-ar`,
      companyId,
      type: "Financial",
      severity: impliedArDays > 60 ? "warning" : "info",
      title: es ? `Antigüedad de cuentas por cobrar ~${Math.round(impliedArDays)} días` : `Receivables aging ~${Math.round(impliedArDays)} days`,
      detail: es
        ? `Las cuentas por cobrar pendientes son de MXN ${Math.round(kpis.arMXN).toLocaleString()}. La cobranza después de 45 días empieza a presionar el capital de trabajo.`
        : `Outstanding AR is MXN ${Math.round(kpis.arMXN).toLocaleString()}. Collections beyond 45 days start to strain working capital.`,
      timestamp: minutesAgo(200),
      date: daysAgo(3),
      isDeadline: false,
      ...owner(["Finance"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} para dar seguimiento a la cobranza.`
            : `${role} administra la cobranza y el capital de trabajo.`
          : fb
            ? `Routed to ${role} for collections follow-up.`
            : `${role} owns collections and working-capital management.`
      ),
    });
  }

  // --- Debt service load (Financial) ------------------------------------------
  if (kpis.debtMXN > 0 && kpis.ebitdaTtmMXN > 0) {
    const debtToEbitda = kpis.debtMXN / kpis.ebitdaTtmMXN;
    if (debtToEbitda > 2.5) {
      alerts.push({
        id: `${companyId}-alert-debt`,
        companyId,
        type: "Financial",
        severity: debtToEbitda > 4 ? "warning" : "info",
        title: es ? `Deuda sobre EBITDA en ${debtToEbitda.toFixed(1)}x` : `Debt-to-EBITDA at ${debtToEbitda.toFixed(1)}x`,
        detail: es
          ? `Deuda pendiente de MXN ${Math.round(kpis.debtMXN).toLocaleString()} frente a un EBITDA de los últimos 12 meses de MXN ${Math.round(kpis.ebitdaTtmMXN).toLocaleString()}.`
          : `Outstanding debt MXN ${Math.round(kpis.debtMXN).toLocaleString()} against trailing EBITDA of MXN ${Math.round(kpis.ebitdaTtmMXN).toLocaleString()}.`,
        timestamp: minutesAgo(600),
        date: daysAgo(7),
        isDeadline: false,
        ...owner(["Finance"], (role, fb) =>
          es
            ? fb
              ? `Asignado a ${role} para dar seguimiento a los convenios con acreedores.`
              : `${role} da seguimiento al margen de cumplimiento de convenios con los acreedores.`
            : fb
              ? `Routed to ${role} for lender-covenant monitoring.`
              : `${role} monitors covenant headroom with lenders.`
        ),
      });
    }
  }

  // --- Staff attendance (Operational — HR) -----------------------------------
  const attendance = attendanceSummary(companyId);
  const worstAttendance = [...attendance.employees].sort((a, b) => b.absences + b.tardies - (a.absences + a.tardies))[0];
  if (worstAttendance && worstAttendance.absences + worstAttendance.tardies >= 5) {
    alerts.push({
      id: `${companyId}-alert-attendance`,
      companyId,
      type: "Operational",
      severity: worstAttendance.unexcusedAbsences >= 2 ? "warning" : "info",
      title: es
        ? `${worstAttendance.employeeName} tiene ${worstAttendance.tardies} llegadas tarde y ${worstAttendance.absences} inasistencias este mes`
        : `${worstAttendance.employeeName} has ${worstAttendance.tardies} late arrivals and ${worstAttendance.absences} absences this month`,
      detail: es
        ? `${worstAttendance.branchName} · ${worstAttendance.role} · Promedio de ${worstAttendance.avgMinutesLate} min de retraso por llegada tarde. ${worstAttendance.unexcusedAbsences} de las inasistencias fueron injustificadas.`
        : `${worstAttendance.branchName} · ${worstAttendance.role} · Averaging ${worstAttendance.avgMinutesLate} min late per tardy. ${worstAttendance.unexcusedAbsences} of the absences were unexcused.`,
      timestamp: minutesAgo(90),
      date: daysAgo(1),
      isDeadline: false,
      ...owner(["Operations", "Executive"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} para dar seguimiento a los horarios de personal.`
            : `${role} administra los horarios y la asistencia del personal.`
          : fb
            ? `Routed to ${role} for staff scheduling follow-up.`
            : `${role} owns shift scheduling and staff attendance.`
      ),
    });
  }
  if (attendance.groupAbsenceRatePct > 6) {
    alerts.push({
      id: `${companyId}-alert-absence-rate`,
      companyId,
      type: "Operational",
      severity: attendance.groupAbsenceRatePct > 9 ? "warning" : "info",
      title: es
        ? `La tasa de inasistencia grupal es de ${attendance.groupAbsenceRatePct.toFixed(1)}%`
        : `Group-wide absence rate at ${attendance.groupAbsenceRatePct.toFixed(1)}%`,
      detail: es
        ? `Últimos 30 días en las 9 sucursales. La más alta es ${attendance.worstBranch.branchName} (${attendance.worstBranch.absenceRatePct.toFixed(1)}%).`
        : `Trailing 30 days across all 9 branches. Highest at ${attendance.worstBranch.branchName} (${attendance.worstBranch.absenceRatePct.toFixed(1)}%).`,
      timestamp: minutesAgo(240),
      date: daysAgo(2),
      isDeadline: false,
      ...owner(["Operations", "Executive"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} para planear la cobertura de personal.`
            : `${role} administra la cobertura de personal entre sucursales.`
          : fb
            ? `Routed to ${role} for staffing coverage planning.`
            : `${role} owns staffing coverage across branches.`
      ),
    });
  }

  // --- Food waste / mermas (Operational) ---------------------------------------
  const waste = wasteSummary(companyId);
  if (waste.totalWastedMXN > 0) {
    const categoryLabel = t.workforce.wasteCategories[waste.worstCategory.categoryKey];
    const reasonLabel = t.workforce.wasteReasons[waste.worstCategory.reasonKey];
    alerts.push({
      id: `${companyId}-alert-waste`,
      companyId,
      type: "Operational",
      severity: waste.totalWastedPctOfPurchases > 6 ? "warning" : "info",
      title: es
        ? `La merma de alimentos y bebidas es de ${waste.totalWastedPctOfPurchases.toFixed(1)}% de las compras este mes`
        : `Food & beverage waste at ${waste.totalWastedPctOfPurchases.toFixed(1)}% of purchases this month`,
      detail: es
        ? `MXN ${Math.round(waste.totalWastedMXN).toLocaleString()} en mermas. Categoría más alta: ${categoryLabel} en ${waste.worstCategory.branchName} (${reasonLabel}).`
        : `MXN ${Math.round(waste.totalWastedMXN).toLocaleString()} in mermas. Highest category: ${categoryLabel} at ${waste.worstCategory.branchName} (${reasonLabel}).`,
      timestamp: minutesAgo(330),
      date: daysAgo(4),
      isDeadline: false,
      ...owner(["Kitchen", "Operations"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} para dar seguimiento al inventario.`
            : `${role} administra el inventario de cocina y el control de mermas.`
          : fb
            ? `Routed to ${role} for inventory follow-up.`
            : `${role} owns kitchen inventory and waste control.`
      ),
    });
  }

  // --- Menu performance: best and worst sellers (Operational) ------------------
  const menu = menuPerformance(companyId);
  const topSeller = menu.bestSellers[0];
  const worstSeller = menu.worstSellers[0];
  if (topSeller) {
    alerts.push({
      id: `${companyId}-alert-top-seller`,
      companyId,
      type: "Operational",
      severity: "info",
      title: es ? `${topSeller.name} es tu producto más vendido este mes` : `${topSeller.name} is your top seller this month`,
      detail: es
        ? `${topSeller.unitsSoldMonthly.toLocaleString()} vendidos, un aumento de ${(topSeller.momChangePct * 100).toFixed(0)}% respecto al mes anterior — MXN ${Math.round(topSeller.revenueMonthlyMXN).toLocaleString()} en ingresos. Asegúrate de que el abasto siga el ritmo.`
        : `${topSeller.unitsSoldMonthly.toLocaleString()} sold, up ${(topSeller.momChangePct * 100).toFixed(0)}% month-over-month — MXN ${Math.round(topSeller.revenueMonthlyMXN).toLocaleString()} in revenue. Make sure supply keeps pace.`,
      timestamp: minutesAgo(150),
      date: daysAgo(1),
      isDeadline: false,
      ...owner(["Kitchen", "Operations"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} para planear el abasto.`
            : `${role} planea el abasto del menú.`
          : fb
            ? `Routed to ${role} for supply planning.`
            : `${role} owns menu supply planning.`
      ),
    });
  }
  if (worstSeller && worstSeller.momChangePct < -0.1) {
    alerts.push({
      id: `${companyId}-alert-slow-seller`,
      companyId,
      type: "Operational",
      severity: "warning",
      title: es
        ? `Las ventas de ${worstSeller.name} bajaron ${Math.abs(worstSeller.momChangePct * 100).toFixed(0)}% este mes`
        : `${worstSeller.name} sales down ${Math.abs(worstSeller.momChangePct * 100).toFixed(0)}% this month`,
      detail: es
        ? `Solo ${worstSeller.unitsSoldMonthly.toLocaleString()} vendidos en todas las sucursales — el producto de menor movimiento del menú. Considera una promoción, actualizar la receta o reemplazarlo.`
        : `Only ${worstSeller.unitsSoldMonthly.toLocaleString()} sold across all branches — the weakest mover on the menu. Consider a promo, recipe refresh, or replacing it.`,
      timestamp: minutesAgo(410),
      date: daysAgo(5),
      isDeadline: false,
      ...owner(["Executive", "Operations"], (role, fb) =>
        es
          ? fb
            ? `Asignado a ${role} para revisar el menú.`
            : `${role} toma las decisiones de estrategia del menú.`
          : fb
            ? `Routed to ${role} for menu review.`
            : `${role} owns menu strategy decisions.`
      ),
    });
  }

  return alerts.sort((a, b) => (a.severity === b.severity ? 0 : a.severity === "critical" ? -1 : b.severity === "critical" ? 1 : a.severity === "warning" ? -1 : 1));
}
