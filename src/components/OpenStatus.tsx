"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const clock = (h: number) => `${h % 12 || 12}${h < 12 ? "am" : "pm"}`;

export function getStatus(now: Date) {
  const { timeZone, opens, closes, closedDays } = siteConfig.hours;
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "long", hour: "numeric", hourCycle: "h23" }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = DAYS.indexOf(get("weekday"));
  const hour = Number(get("hour"));

  if (!closedDays.includes(day) && hour >= opens && hour < closes) {
    return { open: true, text: `Open now until ${clock(closes)}` };
  }
  if (!closedDays.includes(day) && hour < opens) return { open: false, text: `Opens today at ${clock(opens)}` };
  let ahead = 1;
  while (closedDays.includes((day + ahead) % 7)) ahead++;
  const when = ahead === 1 ? "tomorrow" : DAYS[(day + ahead) % 7];
  return { open: false, text: `${closedDays.includes(day) ? "Gone fishin'" : "Closed"}, back ${when} at ${clock(opens)}` };
}

/** Live open or closed state in Roatán time. Falls back to plain hours before hydration. */
export default function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<ReturnType<typeof getStatus> | null>(null);

  useEffect(() => {
    const tick = () => setStatus(getStatus(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`inline-flex items-center gap-2 font-bold ${className}`}>
      <span className={`h-3 w-3 shrink-0 rounded-full border-2 border-current ${status?.open ? "bg-[#6FCF3C]" : "bg-transparent"}`} />
      {status?.text ?? `${siteConfig.hours.days}, ${siteConfig.hours.time}`}
    </span>
  );
}
