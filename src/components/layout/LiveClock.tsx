"use client";

import { useEffect, useState } from "react";

export function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    const kick = setTimeout(() => setNow(new Date()), 0);
    return () => {
      clearInterval(id);
      clearTimeout(kick);
    };
  }, []);

  if (!now) return <span className="font-numeric text-xs text-text-tertiary">--:--:--</span>;

  return (
    <span className="font-numeric text-xs text-text-tertiary">
      {now.toLocaleTimeString("en-US", { hour12: false })}
    </span>
  );
}
