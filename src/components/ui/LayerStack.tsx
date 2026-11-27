"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, reducedMotion } from "@/lib/motion";

export type StackLayer = { key: string; title: ReactNode; body?: ReactNode; items?: string[] };

/**
 * The site's recurring "layers" motif: isometric plates that pull apart as the
 * block scrolls into view. Hovering/focusing a row lifts its plate.
 * tone="paper" for light sections, "ink" for dark ones.
 */
export default function LayerStack({ layers, tone = "ink", caption }: { layers: StackLayer[]; tone?: "ink" | "paper"; caption?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const gap = useRef({ v: 18 });
  const n = layers.length;

  useEffect(() => {
    const el = root.current!;
    const plates = el.querySelectorAll<HTMLElement>(".plate");
    const apply = () =>
      plates.forEach((p) => {
        const i = Number(p.dataset.i);
        const lift = p.dataset.active === "1" ? 26 : 0;
        p.style.transform = `translateZ(${(n - 1 - i) * gap.current.v + lift}px)`;
      });
    apply();
    if (reducedMotion()) {
      gap.current.v = 46;
      apply();
      return;
    }
    const tw = gsap.to(gap.current, {
      v: 62,
      ease: "none",
      onUpdate: apply,
      scrollTrigger: { trigger: el, start: "top 85%", end: "center 45%", scrub: 0.8 },
    });
    const obs = new MutationObserver(apply);
    plates.forEach((p) => obs.observe(p, { attributes: true, attributeFilter: ["data-active"] }));
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
      obs.disconnect();
    };
  }, [n]);

  const paper = tone === "paper";
  return (
    <div ref={root} className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
      <div className="relative mx-auto aspect-square w-full max-w-[26rem] [perspective:1600px]" aria-hidden="true">
        <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(57deg)_rotateZ(-42deg)] rtl:[transform:rotateX(57deg)_rotateZ(42deg)]">
          {layers.map((l, i) => {
            const on = active === i;
            return (
              <div
                key={l.key}
                data-i={i}
                data-active={on ? "1" : "0"}
                className={[
                  "plate absolute inset-[16%] rounded-[14%] border transition-[background-color,border-color,box-shadow] duration-500",
                  paper ? "border-[rgb(21_19_15/0.22)] bg-[rgb(238_233_224/0.72)]" : "border-[rgb(240_232_218/0.18)] bg-[rgb(26_25_22/0.78)]",
                  on ? "!border-amber !bg-[rgb(255_106_31/0.16)] shadow-[0_0_60px_rgb(255_106_31/0.35)]" : "",
                ].join(" ")}
                style={{ transition: "transform 0.7s var(--ease-out-expo), background-color .5s, border-color .5s, box-shadow .5s" }}
              >
                <div
                  className="absolute inset-0 rounded-[inherit] opacity-60"
                  style={{
                    backgroundImage: `linear-gradient(${paper ? "rgb(21 19 15 / 0.08)" : "rgb(240 232 218 / 0.07)"} 1px, transparent 1px), linear-gradient(90deg, ${paper ? "rgb(21 19 15 / 0.08)" : "rgb(240 232 218 / 0.07)"} 1px, transparent 1px)`,
                    backgroundSize: "12.5% 12.5%",
                  }}
                />
                <span className={`absolute start-[9%] top-[8%] font-mono text-[11px] ${on ? "text-amber" : paper ? "text-on-paper-muted" : "text-fg-faint"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`absolute bottom-[10%] end-[10%] size-[9%] rounded-full border ${on ? "border-amber bg-amber" : paper ? "border-[rgb(21_19_15/0.3)]" : "border-[rgb(240_232_218/0.25)]"}`} />
              </div>
            );
          })}
        </div>
      </div>

      <ol className="flex flex-col">
        {layers.map((l, i) => (
          <li key={l.key}>
            <div
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={[
                "group grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t py-5 outline-none transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-amber",
                paper ? "border-[var(--line-paper)]" : "border-[var(--line)]",
              ].join(" ")}
            >
              <span className={`pt-1 font-mono text-xs ${active === i ? "text-amber" : "opacity-50"}`} dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className={`text-[length:var(--text-h3)] font-semibold leading-tight transition-colors ${active === i ? "text-amber" : ""}`}>{l.title}</h3>
                {l.body ? <p className="max-w-prose opacity-75">{l.body}</p> : null}
                {l.items?.length ? (
                  <ul className="flex flex-wrap gap-1.5 pt-1" dir="ltr">
                    {l.items.map((it) => (
                      <li key={it} className="chip font-mono text-[0.76rem]">
                        {it}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </li>
        ))}
        {caption ? <li className="label border-t border-[var(--line)] pt-4 opacity-60">{caption}</li> : null}
      </ol>
    </div>
  );
}
