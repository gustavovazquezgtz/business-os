"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AutomationMode } from "@/domain/types";

interface UIState {
  tourOpen: boolean;
  tourStep: number;
  hasSeenTour: boolean;
  openTour: () => void;
  closeTour: () => void;
  restartTour: () => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  markTourSeen: () => void;

  automationPolicies: Record<string, AutomationMode>;
  setAutomationPolicy: (action: string, mode: AutomationMode) => void;
}

export const DEFAULT_AUTOMATION_POLICIES: Record<string, AutomationMode> = {
  "Convert currency (FX hedge execution)": "APPROVAL_REQUIRED",
  "Pay payroll": "MANUAL_ONLY",
  "Send low cash-balance alert": "AUTO",
  "Renegotiate vendor contract": "APPROVAL_REQUIRED",
  "Post AI-generated tax scenario for review": "AUTO",
  "Move idle cash to short-duration treasury": "APPROVAL_REQUIRED",
};

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      tourOpen: false,
      tourStep: 0,
      hasSeenTour: false,
      openTour: () => set({ tourOpen: true, tourStep: 0 }),
      closeTour: () => set({ tourOpen: false }),
      restartTour: () => set({ tourOpen: true, tourStep: 0 }),
      nextStep: () => set((s) => ({ tourStep: s.tourStep + 1 })),
      prevStep: () => set((s) => ({ tourStep: Math.max(0, s.tourStep - 1) })),
      setStep: (step) => set({ tourStep: step }),
      markTourSeen: () => set({ hasSeenTour: true, tourOpen: false }),

      automationPolicies: DEFAULT_AUTOMATION_POLICIES,
      setAutomationPolicy: (action, mode) =>
        set((s) => ({ automationPolicies: { ...s.automationPolicies, [action]: mode } })),
    }),
    { name: "business-os-ui" }
  )
);
