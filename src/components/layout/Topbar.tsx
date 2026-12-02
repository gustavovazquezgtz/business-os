"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Bell, HelpCircle, Menu } from "lucide-react";
import { BRAND_NAME, COMPANY_PROFILES } from "@/data/generators/companies";
import { LiveIndicator } from "@/components/ui/LiveIndicator";
import { LiveClock } from "@/components/layout/LiveClock";
import { MobileSidebarDrawer } from "@/components/layout/Sidebar";
import { useUIStore } from "@/store/ui";
import { withParams } from "@/lib/urlParams";
import { getDict } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/cn";

export function Topbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lang: Locale = searchParams.get("lang") === "es" ? "es" : "en";
  const t = getDict(lang);
  const restartTour = useUIStore((s) => s.restartTour);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const company = COMPANY_PROFILES[0];

  function onChangeLang(next: Locale) {
    router.push(withParams(pathname, { lang: next === "es" ? "es" : undefined }));
  }

  return (
    <>
      <MobileSidebarDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-panel-border bg-bg-elevated/90 backdrop-blur px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDrawerOpen(true)}
            className="md:hidden flex items-center justify-center rounded-lg p-1.5 text-text-secondary hover:bg-panel hover:text-text-primary"
          >
            <Menu size={18} />
          </button>
          <div className="text-[13px] font-medium text-text-primary">{BRAND_NAME}</div>
          <span className="hidden lg:inline text-xs text-text-tertiary">{company.location}</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center rounded-lg border border-panel-border p-0.5 text-[11px] font-semibold">
            <button
              onClick={() => onChangeLang("en")}
              aria-label="English"
              className={cn("rounded-md px-2 py-1 transition-colors", lang === "en" ? "bg-accent-soft text-accent" : "text-text-tertiary hover:text-text-primary")}
            >
              EN
            </button>
            <button
              onClick={() => onChangeLang("es")}
              aria-label="Español"
              className={cn("rounded-md px-2 py-1 transition-colors", lang === "es" ? "bg-accent-soft text-accent" : "text-text-tertiary hover:text-text-primary")}
            >
              ES
            </button>
          </div>
          <LiveIndicator />
          <span className="hidden sm:inline">
            <LiveClock />
          </span>
          <button
            onClick={restartTour}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-text-secondary hover:bg-panel hover:text-text-primary transition-colors"
            title={t.tour.restart}
          >
            <HelpCircle size={15} />
            <span className="hidden sm:inline">{t.topbar.tour}</span>
          </button>
          <a
            href={withParams("/alerts", { lang: lang === "es" ? "es" : undefined })}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-text-secondary hover:bg-panel hover:text-text-primary transition-colors"
          >
            <Bell size={15} />
          </a>
        </div>
      </header>
    </>
  );
}
