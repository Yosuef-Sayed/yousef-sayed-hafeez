"use client";

import { useEffect, useState } from "react";

/** Live clock in Cairo time (Africa/Cairo), rendered client-side only to avoid hydration drift. */
export default function LocalTime({ locale, className = "" }: { locale: string; className?: string }) {
  const [now, setNow] = useState<{ time: string; zone: string }>({ time: "--:--", zone: "" });
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Cairo",
      hour12: false,
      timeZoneName: "short",
    });
    const update = () => {
      const parts = fmt.formatToParts(new Date());
      const time = parts.filter((p) => p.type === "hour" || p.type === "minute" || p.type === "literal").map((p) => p.value).join("").trim();
      const zone = parts.find((p) => p.type === "timeZoneName")?.value ?? "";
      setNow({ time: time.replace(/\s+$/, ""), zone });
    };
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, [locale]);
  return (
    <time className={`tabular ${className}`} dir="ltr">
      {now.time} <span className="opacity-60">{now.zone}</span>
    </time>
  );
}
