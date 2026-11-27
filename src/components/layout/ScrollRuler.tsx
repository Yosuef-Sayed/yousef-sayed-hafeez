"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionary";

const IDS = ["about", "experience", "work", "skills", "education", "leadership", "certificates", "contact"] as const;

/** Vertical measuring ruler on the inline-end edge: section ticks + a live position marker. */
export default function ScrollRuler({ dict }: { dict: Dictionary }) {
  const pathname = usePathname();
  const isHome = pathname.split("/").filter(Boolean).length === 1;
  const marker = useRef<HTMLSpanElement>(null);
  const [ticks, setTicks] = useState<{ id: string; at: number }[]>([]);

  useEffect(() => {
    if (!isHome) return;
    const measure = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setTicks(
        IDS.map((id) => {
          const el = document.getElementById(id);
          return { id, at: el && h > 0 ? Math.min(1, Math.max(0, el.offsetTop / h)) : 0 };
        }).filter((t) => t.at > 0),
      );
    };
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      const p = h > 0 ? scrollY / h : 0;
      if (marker.current) marker.current.style.top = `${p * 100}%`;
    };
    measure();
    onScroll();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  if (!isHome) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-28 end-4 z-40 hidden w-6 mix-blend-difference xl:block">
      <div className="relative h-full">
        <span className="absolute inset-y-0 end-0 w-px bg-white/25" />
        {Array.from({ length: 41 }, (_, i) => (
          <span key={i} className="absolute end-0 h-px bg-white/30" style={{ top: `${i * 2.5}%`, width: i % 5 === 0 ? 10 : 5 }} />
        ))}
        {ticks.map((t, i) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            tabIndex={-1}
            className="group pointer-events-auto absolute end-0 flex -translate-y-1/2 items-center gap-2"
            style={{ top: `${t.at * 100}%` }}
          >
            <span className="label whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100">{dict.nav[t.id as (typeof IDS)[number]]}</span>
            <span className="font-mono text-[10px] text-white/70">{String(i + 1).padStart(2, "0")}</span>
            <span className="h-px w-4 bg-white" />
          </a>
        ))}
        <span ref={marker} className="absolute end-0 h-px w-6 -translate-y-1/2 bg-white" style={{ top: 0 }}>
          <span className="absolute -top-[3px] end-6 size-[7px] rounded-full bg-white" />
        </span>
      </div>
    </div>
  );
}
