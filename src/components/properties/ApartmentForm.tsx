"use client";

import { useState, type ReactNode } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { usePropertiesStore } from "@/store/properties";
import {
  validateApartment,
  validateLease,
  leaseFromInput,
  leaseToInput,
  type ErrorKey,
  type LeaseInput,
} from "@/services/properties";
import type { Apartment } from "@/domain/properties";
import type { PropertiesStrings } from "./strings";

const inputCls =
  "w-full rounded-lg border border-panel-border bg-panel px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent";

function Field({ label, error, optional, children }: { label: string; error?: string; optional?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-text-secondary">
        {label}
        {optional && <span className="text-text-tertiary"> ({optional})</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-negative">{error}</span>}
    </label>
  );
}

export function ApartmentForm({ t, apartment, onClose }: { t: PropertiesStrings; apartment?: Apartment; onClose: () => void }) {
  const addApartment = usePropertiesStore((s) => s.addApartment);
  const updateApartment = usePropertiesStore((s) => s.updateApartment);
  const setLease = usePropertiesStore((s) => s.setLease);
  const markVacant = usePropertiesStore((s) => s.markVacant);

  const [name, setName] = useState(apartment?.name ?? "");
  const [address, setAddress] = useState(apartment?.address ?? "");
  const [withLease, setWithLease] = useState(!!apartment?.lease);
  const [lease, setLeaseInput] = useState<LeaseInput>(leaseToInput(apartment?.lease));
  const [errors, setErrors] = useState<Partial<Record<string, ErrorKey>>>({});

  const err = (k: string) => (errors[k] ? t.errors[errors[k] as ErrorKey] : undefined);
  const setL = (k: keyof LeaseInput) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setLeaseInput((l) => ({ ...l, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Partial<Record<string, ErrorKey>> = { ...validateApartment({ name }) };
    if (withLease) Object.assign(errs, validateLease(lease));
    setErrors(errs);
    if (Object.keys(errs).length) return;

    let id = apartment?.id;
    if (id) updateApartment(id, { name, address });
    else id = addApartment({ name, address });
    if (withLease) setLease(id, leaseFromInput(lease));
    else if (apartment?.lease) markVacant(id);
    onClose();
  }

  return (
    <Card>
      <form onSubmit={submit} noValidate>
        <CardHeader title={apartment ? t.editApartment : t.addApartment} />
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-tertiary">{t.apartmentSection}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label={t.name} error={err("name")}>
            <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label={t.address} optional={t.optional}>
            <input className={inputCls} value={address} onChange={(e) => setAddress(e.target.value)} />
          </Field>
        </div>

        <div className="mt-5 mb-2 flex items-center justify-between gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">{t.leaseSection}</h4>
          <label className="flex items-center gap-2 text-xs text-text-secondary">
            <input type="checkbox" checked={withLease} onChange={(e) => setWithLease(e.target.checked)} className="accent-[var(--accent)]" />
            {apartment?.lease ? t.editLease : t.addLease}
          </label>
        </div>
        {withLease && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label={t.tenantName} error={err("tenantName")}>
              <input className={inputCls} value={lease.tenantName} onChange={setL("tenantName")} />
            </Field>
            <Field label={t.phone} optional={t.optional}>
              <input className={inputCls} type="tel" value={lease.phone} onChange={setL("phone")} />
            </Field>
            <Field label={t.email} optional={t.optional} error={err("email")}>
              <input className={inputCls} type="email" value={lease.email} onChange={setL("email")} />
            </Field>
            <Field label={t.monthlyRent} error={err("monthlyRent")}>
              <input className={inputCls} inputMode="numeric" value={lease.monthlyRent} onChange={setL("monthlyRent")} />
            </Field>
            <Field label={t.leaseStart} error={err("startDate")}>
              <input className={inputCls} type="date" value={lease.startDate} onChange={setL("startDate")} />
            </Field>
            <Field label={t.leaseEnd} error={err("endDate")}>
              <input className={inputCls} type="date" value={lease.endDate} onChange={setL("endDate")} />
            </Field>
            <Field label={t.dueDay} error={err("dueDay")}>
              <input className={inputCls} inputMode="numeric" value={lease.dueDay} onChange={setL("dueDay")} />
            </Field>
            <Field label={t.deposit} optional={t.optional} error={err("deposit")}>
              <input className={inputCls} inputMode="numeric" value={lease.deposit} onChange={setL("deposit")} />
            </Field>
          </div>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-lg border border-panel-border px-3 py-2 text-xs font-medium text-text-secondary hover:text-text-primary">
            {t.cancel}
          </button>
          <button type="submit" className="rounded-lg bg-accent px-3 py-2 text-xs font-medium text-bg hover:opacity-90">
            {t.save}
          </button>
        </div>
      </form>
    </Card>
  );
}
