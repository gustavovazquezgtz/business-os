export function LiveIndicator({ label = "LIVE" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-live">
      <span className="relative flex h-1.5 w-1.5">
        <span className="live-dot absolute inline-flex h-full w-full rounded-full bg-live" />
      </span>
      {label}
    </span>
  );
}
