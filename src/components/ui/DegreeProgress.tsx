"use client";

import { useEffect, useState } from "react";

/** A ruler from start to end year with a marker at today. Computed in the browser so it never goes stale. */
export default function DegreeProgress({ start, end, label, locale }: { start: string; end: string; label: string; locale: string }) {
  const [p, setP] = useState<number | null>(null);
  const y0 = Number(start.slice(0, 4));
  const y1 = Number(end.slice(0, 4));
  const years = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i);

  useEffect(() => {
    const t0 = Date.UTC(y0, Number(start.slice(5, 7)) - 1);
    const t1 = Date.UTC(y1, Number(end.slice(5, 7)) - 1);
    const id = requestAnimationFrame(() => setP(Math.min(1, Math.max(0, (Date.now() - t0) / (t1 - t0)))));
    return () => cancelAnimationFrame(id);
  }, [start, end, y0, y1]);

  const pct = p === null ? 0 : Math.round(p * 100);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between text-sm">
        <span className="label text-fg-faint">{label}</span>
        <span className="font-mono text-amber tabular" dir="ltr">{p === null ? "—" : `${pct}%`}</span>
      </div>
      <div
        className="relative h-10"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-valuetext={locale === "ar" ? `${pct}٪` : `${pct}%`}
      >
        <span className="absolute inset-x-0 top-3 h-px bg-[var(--line-strong)]" />
        <span className="absolute start-0 top-3 h-px bg-amber transition-[width] duration-[1600ms] ease-[var(--ease-out-expo)]" style={{ width: `${pct}%` }} />
        <span className="absolute top-[7px] size-3 -translate-x-1/2 rounded-full bg-amber shadow-[0_0_0_4px_rgb(255_106_31/0.2)] transition-[inset-inline-start] duration-[1600ms] ease-[var(--ease-out-expo)] rtl:translate-x-1/2" style={{ insetInlineStart: `${pct}%` }} />
        <div className="absolute inset-x-0 top-5 flex justify-between">
          {years.map((y) => (
            <span key={y} className="flex flex-col items-center gap-1">
              <span className="h-1.5 w-px bg-[var(--line-strong)]" />
              <span className="font-mono text-[10px] text-fg-faint">{y}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
