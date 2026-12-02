import { cn } from "@/lib/cn";

type Tone = "neutral" | "positive" | "negative" | "warning" | "critical" | "accent";

const TONE_CLASSES: Record<Tone, string> = {
  neutral: "bg-text-tertiary/10 text-text-secondary",
  positive: "bg-positive/12 text-positive",
  negative: "bg-negative/12 text-negative",
  warning: "bg-warning/12 text-warning",
  critical: "bg-critical/15 text-critical",
  accent: "bg-accent-soft text-accent",
};

export function Badge({ children, tone = "neutral", className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function priorityTone(priority: string): Tone {
  switch (priority) {
    case "CRITICAL":
      return "critical";
    case "HIGH":
      return "warning";
    case "MEDIUM":
      return "accent";
    default:
      return "neutral";
  }
}

export function riskTone(risk: string): Tone {
  switch (risk) {
    case "High":
      return "critical";
    case "Medium":
      return "warning";
    default:
      return "positive";
  }
}

export function severityTone(severity: string): Tone {
  switch (severity) {
    case "critical":
      return "critical";
    case "warning":
      return "warning";
    default:
      return "accent";
  }
}
