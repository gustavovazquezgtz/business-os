"use client";

import { useState, useSyncExternalStore } from "react";
import { Building2, Pencil, Trash2, UserMinus, Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Stat } from "@/components/ui/Stat";
import { formatMXN } from "@/lib/format";
import { usePropertiesStore } from "@/store/properties";
import { apartmentStatus, summarize } from "@/services/properties";
import type { Apartment } from "@/domain/properties";
import { ApartmentForm } from "./ApartmentForm";
import type { PropertiesStrings } from "./strings";

// Hydration state comes from zustand's persist API. It is false on the server (no storage) and
// during React hydration, so the first client render matches the server's.
const subscribeHydration = (cb: () => void) => usePropertiesStore.persist.onFinishHydration(cb);
const getHydrated = () => usePropertiesStore.persist.hasHydrated();
const getServerHydrated = () => false;

export function PropertiesClient({ t }: { t: PropertiesStrings }) {
  const ready = useSyncExternalStore(subscribeHydration, getHydrated, getServerHydrated);
  const apartments = usePropertiesStore((s) => s.apartments);
  const deleteApartment = usePropertiesStore((s) => s.deleteApartment);
  const markVacant = usePropertiesStore((s) => s.markVacant);

  const [formFor, setFormFor] = useState<"new" | Apartment | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const sum = summarize(apartments);
  const addBtn = (
    <button
      type="button"
      onClick={() => setFormFor("new")}
      className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-bg transition-opacity hover:opacity-90"
    >
      <Plus size={14} />
      {t.addApartment}
    </button>
  );

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1400px] mx-auto">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary tracking-tight">{t.title}</h1>
          <p className="text-sm text-text-tertiary mt-1">{t.subtitle}</p>
        </div>
        {ready && apartments.length > 0 && !formFor && addBtn}
      </div>

      {!ready ? (
        <Card>
          <p className="text-sm text-text-tertiary">{t.loading}</p>
        </Card>
      ) : (
        <>
          {formFor && (
            <ApartmentForm
              key={formFor === "new" ? "new" : formFor.id}
              t={t}
              apartment={formFor === "new" ? undefined : formFor}
              onClose={() => setFormFor(null)}
            />
          )}

          {apartments.length === 0 ? (
            !formFor && (
              <Card className="text-center py-10">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Building2 size={20} />
                </div>
                <h3 className="text-sm font-medium text-text-primary">{t.emptyTitle}</h3>
                <p className="mx-auto mt-1 mb-4 max-w-md text-xs text-text-tertiary">{t.emptyBody}</p>
                {addBtn}
              </Card>
            )
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card><Stat label={t.totalApartments} value={sum.total} /></Card>
                <Card><Stat label={t.occupiedCount} value={sum.occupied} /></Card>
                <Card><Stat label={t.vacantCount} value={sum.vacant} /></Card>
                <Card><Stat label={t.monthlyIncome} value={formatMXN(sum.monthlyRentRoll)} /></Card>
              </div>

              <Card>
                <CardHeader title={t.title} />
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-panel-border text-xs text-text-tertiary">
                        <th className="py-2 pr-3 font-medium">{t.colApartment}</th>
                        <th className="py-2 pr-3 font-medium">{t.colAddress}</th>
                        <th className="py-2 pr-3 font-medium">{t.colStatus}</th>
                        <th className="py-2 pr-3 font-medium">{t.colTenant}</th>
                        <th className="py-2 pr-3 font-medium text-right">{t.colRent}</th>
                        <th className="py-2 font-medium text-right">{t.colActions}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {apartments.map((a) => {
                        const occupied = apartmentStatus(a) === "occupied";
                        return (
                          <tr key={a.id} className="border-b border-panel-border/60 last:border-0 align-middle">
                            <td className="py-2.5 pr-3 font-medium text-text-primary">{a.name}</td>
                            <td className="py-2.5 pr-3 text-text-secondary">{a.address ?? "—"}</td>
                            <td className="py-2.5 pr-3">
                              <Badge tone={occupied ? "positive" : "neutral"}>{occupied ? t.occupied : t.vacant}</Badge>
                            </td>
                            <td className="py-2.5 pr-3 text-text-secondary">
                              {a.lease ? (
                                <div>
                                  <div className="text-text-primary">{a.lease.tenantName}</div>
                                  <div className="text-[11px] text-text-tertiary">
                                    {t.dueDayPrefix} {a.lease.dueDay}
                                  </div>
                                </div>
                              ) : (
                                t.noTenant
                              )}
                            </td>
                            <td className="py-2.5 pr-3 text-right font-numeric text-text-primary whitespace-nowrap">
                              {a.lease ? formatMXN(a.lease.monthlyRent) : t.noTenant}
                            </td>
                            <td className="py-2.5 text-right whitespace-nowrap">
                              {confirmId === a.id ? (
                                <span className="inline-flex items-center gap-2 text-xs">
                                  <span className="text-negative">{t.confirmDeleteBody}</span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      deleteApartment(a.id);
                                      setConfirmId(null);
                                      if (typeof formFor === "object" && formFor?.id === a.id) setFormFor(null);
                                    }}
                                    className="rounded-lg bg-negative px-2.5 py-1.5 font-medium text-bg"
                                  >
                                    {t.delete}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmId(null)}
                                    className="rounded-lg border border-panel-border px-2.5 py-1.5 text-text-secondary hover:text-text-primary"
                                  >
                                    {t.cancel}
                                  </button>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1">
                                  {occupied && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        markVacant(a.id);
                                        // An open edit form still holds the old lease; close it so Save can't restore it.
                                        if (typeof formFor === "object" && formFor?.id === a.id) setFormFor(null);
                                      }}
                                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-text-secondary hover:bg-bg hover:text-text-primary"
                                    >
                                      <UserMinus size={14} />
                                      {t.markVacant}
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setFormFor(a)}
                                    aria-label={`${t.edit} ${a.name}`}
                                    title={t.edit}
                                    className="rounded-lg p-1.5 text-text-secondary hover:bg-bg hover:text-text-primary"
                                  >
                                    <Pencil size={15} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmId(a.id)}
                                    aria-label={`${t.delete} ${a.name}`}
                                    title={t.delete}
                                    className="rounded-lg p-1.5 text-text-secondary hover:bg-bg hover:text-negative"
                                  >
                                    <Trash2 size={15} />
                                  </button>
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  );
}
