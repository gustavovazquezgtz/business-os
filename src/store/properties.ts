"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Apartment, Lease } from "@/domain/properties";

interface PropertiesState {
  apartments: Apartment[];
  addApartment: (input: { name: string; address?: string }) => string;
  updateApartment: (id: string, patch: { name?: string; address?: string }) => void;
  deleteApartment: (id: string) => void;
  setLease: (id: string, lease: Lease) => void;
  markVacant: (id: string) => void;
}

export const usePropertiesStore = create<PropertiesState>()(
  persist(
    (set) => ({
      apartments: [],
      addApartment: ({ name, address }) => {
        const id = crypto.randomUUID();
        set((s) => ({
          apartments: [...s.apartments, { id, name: name.trim(), address: address?.trim() || undefined }],
        }));
        return id;
      },
      updateApartment: (id, patch) =>
        set((s) => ({
          apartments: s.apartments.map((a) =>
            a.id === id
              ? {
                  ...a,
                  ...(patch.name !== undefined ? { name: patch.name.trim() } : {}),
                  ...(patch.address !== undefined ? { address: patch.address.trim() || undefined } : {}),
                }
              : a
          ),
        })),
      deleteApartment: (id) => set((s) => ({ apartments: s.apartments.filter((a) => a.id !== id) })),
      setLease: (id, lease) =>
        set((s) => ({ apartments: s.apartments.map((a) => (a.id === id ? { ...a, lease } : a)) })),
      markVacant: (id) =>
        set((s) => ({
          apartments: s.apartments.map((a) => {
            if (a.id !== id) return a;
            const { lease: _lease, ...rest } = a;
            void _lease;
            return rest;
          }),
        })),
    }),
    {
      name: "bos-properties-v1",
      version: 1,
      partialize: (s) => ({ apartments: s.apartments }),
    }
  )
);
