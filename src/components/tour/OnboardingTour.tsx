"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/cn";
import { getDict } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locale";

export function OnboardingTour() {
  const { tourOpen, tourStep, hasSeenTour, openTour, nextStep, prevStep, markTourSeen, setStep } = useUIStore();
  const searchParams = useSearchParams();
  const lang: Locale = searchParams.get("lang") === "es" ? "es" : "en";
  const t = getDict(lang).tour;
  const steps = t.steps;

  useEffect(() => {
    if (!hasSeenTour) {
      const timer = setTimeout(() => openTour(), 600);
      return () => clearTimeout(timer);
    }
  }, [hasSeenTour, openTour]);

  if (!tourOpen) return null;

  const step = steps[Math.min(tourStep, steps.length - 1)];
  const isLast = tourStep >= steps.length - 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl border border-panel-border bg-bg-elevated p-6 shadow-2xl fade-in-up">
        <div className="flex items-start justify-between mb-5">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-accent">{t.stepOf(tourStep + 1, steps.length)}</span>
          <button onClick={markTourSeen} className="text-text-tertiary hover:text-text-primary">
            <X size={16} />
          </button>
        </div>

        <h2 className="text-lg font-semibold text-text-primary mb-2">{step.title}</h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-6">{step.body}</p>

        <div className="flex items-center gap-1.5 mb-6">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === tourStep ? "w-6 bg-accent" : "w-1.5 bg-panel-border"
              )}
            />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button onClick={markTourSeen} className="text-xs text-text-tertiary hover:text-text-primary">
            {t.skip}
          </button>
          <div className="flex items-center gap-2">
            {tourStep > 0 && (
              <button
                onClick={prevStep}
                className="rounded-lg border border-panel-border px-3 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
              >
                {t.back}
              </button>
            )}
            <button
              onClick={isLast ? markTourSeen : nextStep}
              className="rounded-lg bg-accent px-4 py-1.5 text-xs font-semibold text-black hover:opacity-90"
            >
              {isLast ? t.getStarted : t.next}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RestartTourFab() {
  const openTour = useUIStore((s) => s.openTour);
  const searchParams = useSearchParams();
  const lang: Locale = searchParams.get("lang") === "es" ? "es" : "en";
  const t = getDict(lang).tour;
  return (
    <button
      onClick={openTour}
      className="fixed bottom-5 right-5 z-40 hidden md:block rounded-full border border-panel-border bg-bg-elevated px-4 py-2 text-xs font-medium text-text-secondary shadow-lg hover:text-text-primary"
    >
      {t.restart}
    </button>
  );
}
