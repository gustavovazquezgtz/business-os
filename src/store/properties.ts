"use client";
import { create } from "zustand";
import { persist, createJSONStorage, type StateStorage } from "zustand/middleware";
import type { Apartment, Lease } from "@/domain/properties";

interface PropertiesState {
  apartments: Apartment[];
  addApartment: (input: { name: string; address?: string }) => string;
  updateApartment: (id: string, patch: { name?: string; address?: string }) => void;
  deleteApartment: (id: string) => void;
  setLease: (id: string, lease: Lease) => void;
  markVacant: (id: string) => void;
}

// Storage that never throws: blocked storage (privacy modes) and corrupt or wrong-shape saved data
// both degrade to "nothing saved", so rehydration always finishes and the page never hangs or crashes.
const safeStorage: StateStorage = {
  getItem: (key) => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return null;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed?.state?.apartments) ? raw : null;
    } catch {
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* storage blocked or full: keep working in memory */
    }
  },
  removeItem: (key) => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
};

// crypto.randomUUID is only available in secure contexts (https or localhost).
function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export const usePropertiesStore = create<PropertiesState>()(
  persist(
    (set) => ({
      apartments: [],
      addApartment: ({ name, address }) => {
        const id = newId();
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
      storage: createJSONStorage(() => safeStorage),
      migrate: (persisted) => persisted as { apartments: Apartment[] },
      partialize: (s) => ({ apartments: s.apartments }),
    }
  )
);
