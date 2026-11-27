"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { getSite, showcase } from "@/content/showcase";
import type { Locale } from "@/i18n/config";
import { gsap, dirSign, finePointer, onReady, reducedMotion } from "@/lib/motion";

/**
 * Three browser windows showing the real landing pages, layered with depth.
 * - Each window is ONE link to its live site (no nested links).
 * - Resting pose: logical inset (mirrors in RTL) + CSS individual transforms (rotate/scale)
 *   from --r/--s, rotation mirrored through --dir. Hover/focus lifts a window to the front
 *   (see .bwin in globals.css).
 * - GSAP only drives the inner wrapper (entrance fan-out) and the stage tilt, so it never
 *   fights the CSS hover transforms.
 */

/** Resting layout, in % of the stage. Index 0 is the front window. */
const POSE = [
  { x: 13, y: 30, r: -2.2, s: 1, z: 3 },
  { x: 0, y: 4, r: -6.5, s: 0.86, z: 1 },
  { x: 28, y: 0, r: 5.5, s: 0.86, z: 2 },
];

export default function BrowserStack({
  locale,
  visitLabel,
  externalLabel,
  className = "",
  sizes = "(min-width: 1024px) 40rem, 90vw",
  priority = false,
}: {
  locale: Locale;
  visitLabel: string;
  externalLabel: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    const inners = el.querySelectorAll<HTMLElement>(".bwin-inner");
    const stage = el.querySelector<HTMLElement>(".bstack-stage")!;

    // entrance: each window rises untilted (its inner cancels the outer rotation), then fans out
    inners.forEach((inner, i) => gsap.set(inner, { opacity: 0, y: 70, rotation: -POSE[i].r * dirSign() }));
    const fan = () =>
      gsap.to(inners, {
        opacity: 1,
        y: 0,
        rotation: 0,
        duration: 1.5,
        stagger: { each: 0.12, from: "end" },
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
      });
    let tween: gsap.core.Tween | null = null;
    const unready = onReady(() => {
      tween = fan();
    });

    // pointer parallax on the whole stage (fine pointers only)
    let cleanup = () => {};
    if (finePointer()) {
      const rx = gsap.quickTo(stage, "rotationX", { duration: 0.9, ease: "power3.out" });
      const ry = gsap.quickTo(stage, "rotationY", { duration: 0.9, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        rx(((e.clientY - r.top) / r.height - 0.5) * -6);
        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
      };
      const leave = () => {
        rx(0);
        ry(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanup = () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    }
    return () => {
      unready();
      tween?.scrollTrigger?.kill();
      tween?.kill();
      cleanup();
      gsap.set(inners, { clearProps: "all" });
    };
  }, []);

  return (
    <div ref={root} className={`bstack relative aspect-[16/11.4] w-full [perspective:1800px] ${className}`}>
      {/* flat stage on purpose: preserve-3d would depth-sort the windows and ignore z-index */}
      <div className="bstack-stage absolute inset-0">
        {showcase.order.map((id, i) => {
          const site = getSite(id);
          const p = POSE[i];
          return (
            <a
              key={id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bwin group/w absolute w-[72%] rounded-[0.9rem] outline-none"
              style={{ insetInlineStart: `${p.x}%`, top: `${p.y}%`, "--r": `${p.r}deg`, "--s": p.s, zIndex: p.z } as React.CSSProperties}
              aria-label={`${visitLabel}: ${site.name[locale]} — ${site.host} (${externalLabel})`}
              data-cursor={visitLabel}
            >
              <span className="bwin-inner block">
                <span className="block overflow-hidden rounded-[0.9rem] bg-[#161513] shadow-[0_60px_90px_-40px_rgb(0_0_0/0.85),0_18px_40px_-18px_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(255_255_255/0.09)] transition-shadow duration-500 group-hover/w:shadow-[0_80px_120px_-40px_rgb(0_0_0/0.9),0_0_0_1px_var(--color-amber)] group-focus-visible/w:shadow-[0_0_0_2px_var(--color-amber)]">
                  {/* window chrome */}
                  <span className="flex h-7 items-center gap-1.5 border-b border-white/[0.06] bg-[#1d1c19] px-3 md:h-8" dir="ltr">
                    <span className="size-2 rounded-full bg-[#ff5f57]/80" />
                    <span className="size-2 rounded-full bg-[#febc2e]/80" />
                    <span className="size-2 rounded-full bg-[#28c840]/80" />
                    <span className="mx-auto flex max-w-[70%] items-center gap-1.5 truncate rounded-md bg-white/[0.06] px-2.5 py-0.5 font-mono text-[9px] text-fg-muted md:text-[10px]">
                      <svg width="8" height="9" viewBox="0 0 8 9" aria-hidden="true" className="shrink-0 opacity-70">
                        <path d="M1.5 4V2.8a2.5 2.5 0 0 1 5 0V4M1 4h6v4.5H1z" fill="none" stroke="currentColor" />
                      </svg>
                      <span className="truncate">{site.host}</span>
                    </span>
                  </span>
                  <span className="relative block aspect-[16/10] overflow-hidden">
                    <Image
                      src={site.shot.src}
                      alt=""
                      width={site.shot.w}
                      height={site.shot.h}
                      sizes={sizes}
                      quality={85}
                      priority={priority && i === 0}
                      className="size-full object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover/w:scale-[1.025]"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-black/20" />
                  </span>
                </span>
                {/* name tag, revealed on hover/focus */}
                <span className="pointer-events-none absolute -bottom-3 start-4 flex translate-y-2 items-center gap-2 rounded-full bg-fg px-3 py-1.5 text-xs font-semibold text-ink opacity-0 shadow-lg transition-all duration-500 group-hover/w:translate-y-0 group-hover/w:opacity-100 group-focus-visible/w:translate-y-0 group-focus-visible/w:opacity-100">
                  <span className="size-1.5 rounded-full" style={{ background: site.accent }} />
                  {site.name[locale]}
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                    <path d="M7 17 17 7M8.5 7H17v8.5" />
                  </svg>
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
