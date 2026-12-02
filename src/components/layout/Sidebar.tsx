"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  Activity,
  Map,
  Users,
  Sparkles,
  Landmark,
  ArrowLeftRight,
  FlaskConical,
  ListChecks,
  Radar,
  FolderSearch,
  Bell,
  BookOpen,
  Star,
  Building2,
  Settings as SettingsIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { withParams } from "@/lib/urlParams";
import { BRAND_NAME } from "@/data/generators/companies";
import { getDict } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locale";

function navItems(lang: Locale) {
  const t = getDict(lang).nav;
  return [
    { href: "/overview", label: t.overview, icon: LayoutDashboard },
    { href: "/live-operations", label: t.liveOperations, icon: Activity },
    { href: "/workforce", label: t.workforce, icon: Users },
    { href: "/blueprint", label: t.blueprint, icon: Map },
    { href: "/optimization", label: t.optimization, icon: Sparkles },
    { href: "/tax-intelligence", label: t.taxIntelligence, icon: Landmark },
    { href: "/fx-intelligence", label: t.fxIntelligence, icon: ArrowLeftRight },
    { href: "/scenario-lab", label: t.scenarioLab, icon: FlaskConical },
    { href: "/decision-center", label: t.decisionCenter, icon: ListChecks },
    { href: "/opportunity-radar", label: t.opportunityRadar, icon: Radar },
    { href: "/deal-room", label: t.dealRoom, icon: FolderSearch },
    { href: "/alerts", label: t.alerts, icon: Bell },
    { href: "/decision-memory", label: t.decisionMemory, icon: BookOpen },
    { href: "/reviews", label: t.reviews, icon: Star },
    { href: "/properties", label: t.properties, icon: Building2 },
    { href: "/settings", label: t.settings, icon: SettingsIcon },
  ];
}

function useNavParams() {
  const searchParams = useSearchParams();
  const company = searchParams.get("company") ?? undefined;
  const lang: Locale = searchParams.get("lang") === "es" ? "es" : "en";
  return { company, lang };
}

function NavLinks({ company, lang, pathname, onNavigate }: { company?: string; lang: Locale; pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
      {navItems(lang).map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={withParams(item.href, { company, lang: lang === "es" ? "es" : undefined })}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
              active
                ? "bg-accent-soft text-accent"
                : "text-text-secondary hover:bg-panel hover:text-text-primary"
            )}
          >
            <Icon size={16} strokeWidth={2} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { company, lang } = useNavParams();
  const t = getDict(lang);

  return (
    <aside className="hidden md:flex md:flex-col w-60 shrink-0 border-r border-panel-border bg-bg-elevated h-screen sticky top-0">
      <div className="px-5 py-5 border-b border-panel-border">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-accent/15 flex items-center justify-center">
            <div className="h-2.5 w-2.5 rounded-sm bg-accent" />
          </div>
          <div>
            <div className="text-sm font-semibold text-text-primary leading-tight">{BRAND_NAME}</div>
            <div className="text-[11px] text-text-tertiary leading-tight">{t.app.tagline}</div>
          </div>
        </div>
      </div>
      <NavLinks company={company} lang={lang} pathname={pathname} />
      <div className="px-4 py-4 border-t border-panel-border text-[11px] text-text-tertiary">{t.nav.footer}</div>
    </aside>
  );
}

export function MobileSidebarDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { company, lang } = useNavParams();
  const t = getDict(lang);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 md:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <aside className="absolute left-0 top-0 h-full w-64 bg-bg-elevated border-r border-panel-border flex flex-col fade-in-up">
        <div className="px-5 py-5 border-b border-panel-border flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-text-primary leading-tight">{BRAND_NAME}</div>
            <div className="text-[11px] text-text-tertiary leading-tight">{t.app.tagline}</div>
          </div>
        </div>
        <NavLinks company={company} lang={lang} pathname={pathname} onNavigate={onClose} />
      </aside>
    </div>
  );
}
