"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Live "Open now / Closed" badge based on the store's Saskatoon hours.
 * Open Mon–Fri 7:00–23:00 and Sat–Sun 8:00–23:00. Saskatchewan does not
 * observe DST, so its offset is a fixed UTC-6 (CST) year-round.
 */
function getSaskatoonNow(): { day: number; minutes: number } {
  const now = new Date();
  // Shift current UTC time to fixed UTC-6.
  const sask = new Date(now.getTime() + now.getTimezoneOffset() * 60_000 - 6 * 60 * 60_000);
  return { day: sask.getDay(), minutes: sask.getHours() * 60 + sask.getMinutes() };
}

function computeOpen(): boolean {
  const { day, minutes } = getSaskatoonNow();
  const isWeekend = day === 0 || day === 6;
  const open = isWeekend ? 8 * 60 : 7 * 60;
  const close = 23 * 60;
  return minutes >= open && minutes < close;
}

export function OpenStatus({ className }: { className?: string }) {
  const [open, setOpen] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    setOpen(computeOpen());
    const id = setInterval(() => setOpen(computeOpen()), 60_000);
    return () => clearInterval(id);
  }, []);

  // Default to a neutral "Open daily" look until hydrated to avoid mismatch.
  const isOpen = open ?? true;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border bg-white/90 px-3.5 py-1.5 text-sm font-semibold shadow-sm backdrop-blur dark:bg-white/10",
        isOpen
          ? "border-emerald-200 text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-400"
          : "border-red-200 text-red-700 dark:border-red-400/30 dark:text-red-400",
        className
      )}
    >
      <span className="relative flex size-2.5">
        <span
          className={cn(
            "absolute inline-flex size-full animate-ping rounded-full opacity-75",
            isOpen ? "bg-emerald-500" : "bg-red-500"
          )}
        />
        <span
          className={cn(
            "relative inline-flex size-2.5 rounded-full",
            isOpen ? "bg-emerald-500" : "bg-red-500"
          )}
        />
      </span>
      {open === null ? "Open daily" : isOpen ? "Open now" : "Closed now"}
    </span>
  );
}
