import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Stat({
  label,
  value,
  delta,
  deltaTone,
  caption,
  className,
}: {
  label: string;
  value: ReactNode;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  caption?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="text-xs text-text-tertiary">{label}</div>
      <div className="font-numeric text-2xl font-semibold text-text-primary tracking-tight">{value}</div>
      <div className="flex items-center gap-2 text-xs">
        {delta && (
          <span
            className={cn(
              "font-numeric font-medium",
              deltaTone === "positive" && "text-positive",
              deltaTone === "negative" && "text-negative",
              (!deltaTone || deltaTone === "neutral") && "text-text-tertiary"
            )}
          >
            {delta}
          </span>
        )}
        {caption && <span className="text-text-tertiary">{caption}</span>}
      </div>
    </div>
  );
}
