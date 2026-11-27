"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import DialRing from "@/assets/illustrations/DialRing";
import { Brand } from "@/components/ui/Icon";
import type { BrandKey } from "@/assets/icons/brands";
import { gsap, ScrollTrigger, finePointer, onReady, reducedMotion } from "@/lib/motion";

/*
 * Geometry of the prepared portrait (1104 × 1540, see scripts/prepare-assets.py):
 * the disc is centred at (552, 970) with r = 540 px. Everything below is in % of
 * that image box, so the composition scales as one piece.
 */
const CX = 50;
const CY = (970 / 1540) * 100; // 62.99
const RX = (540 / 1104) * 100; // 48.91  (radius as % of width)
const RY = (540 / 1540) * 100; // 35.06  (radius as % of height)
const DISC = { left: `${CX - RX}%`, top: `${CY - RY}%`, width: `${RX * 2}%`, height: `${RY * 2}%` };

// pop-out mask: inside the disc  ∪  everything above the disc's centre line
const circle = `radial-gradient(ellipse ${RX}% ${RY}% at ${CX}% ${CY}%, #000 99.2%, transparent 100%)`;
const popOutMask = {
  WebkitMaskImage: `${circle}, linear-gradient(#000, #000)`,
  maskImage: `${circle}, linear-gradient(#000, #000)`,
  WebkitMaskSize: `100% 100%, 100% ${CY}%`,
  maskSize: `100% 100%, 100% ${CY}%`,
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "0 0, 0 0",
  maskPosition: "0 0, 0 0",
} as const;
const discMask = { WebkitMaskImage: circle, maskImage: circle } as const;

type Chip = { label: string; brand?: BrandKey };

export default function Portrait({ alt, chips }: { alt: string; chips: Chip[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = stage.current!;
    const fig = figure.current!;
    const q = gsap.utils.selector(st);
    const chipsEls = q<HTMLElement>(".orbit-chip");
    const still = reducedMotion();

    /* orbit: chips travel an ellipse; behind the disc on the far side, in front on the near side */
    const orbit = { a: 0 };
    const fade = { v: still ? 1 : 0 };
    const place = () => {
      const w = fig.clientWidth;
      const h = fig.clientHeight;
      const cx = w * (CX / 100);
      const cy = h * ((CY + RY * 0.18) / 100);
      const rx = w * (RX / 100) * (innerWidth < 640 ? 1.02 : 1.16);
      const ry = h * (RY / 100) * 0.3;
      chipsEls.forEach((el, i) => {
        const t = orbit.a + (i / chipsEls.length) * Math.PI * 2;
        const s = Math.sin(t);
        const x = cx + Math.cos(t) * rx;
        const y = cy + s * ry;
        const depth = (s + 1) / 2; // 0 far, 1 near
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${0.78 + depth * 0.32})`;
        el.style.zIndex = s > 0 ? "8" : "3";
        el.style.opacity = String((0.35 + depth * 0.65) * fade.v);
        el.style.filter = s > 0 ? "none" : `blur(${(1 - depth) * 1.2}px)`;
      });
    };
    place();
    const tick = (_t: number, dt: number) => {
      orbit.a += dt * 0.00011;
      place();
    };

    const ctx = gsap.context(() => {
      if (still) return;
      gsap.set([q(".p-disc"), q(".p-dial"), q(".p-portrait"), q(".p-shadow"), q(".p-box"), q(".p-glow")], { opacity: 0 });
    }, st);

    const unready = onReady(() => {
      if (still) return;
      gsap.ticker.add(tick);
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q(".p-disc"), { scale: 0.35, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6 })
        .fromTo(q(".p-dial"), { rotate: -90, scale: 0.85, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 2 }, 0.1)
        .fromTo(q(".p-glow"), { opacity: 0 }, { opacity: 1, duration: 2 }, 0.2)
        .fromTo(q(".p-portrait"), { yPercent: 22, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.7 }, 0.25)
        .fromTo(q(".p-shadow"), { opacity: 0 }, { opacity: 1, duration: 1.4 }, 0.6)
        .fromTo(q(".p-box"), { scale: 1.25, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.6)" }, 1.05)
        .fromTo(q(".p-box-scan"), { top: "0%" }, { top: "100%", duration: 1.4, ease: "power2.inOut" }, 1.25)
        .to(fade, { v: 1, duration: 1.2, onUpdate: place }, 1.1);
    });

    /* pointer parallax: each layer at its own depth */
    let off = () => {};
    if (!still && finePointer()) {
      const layers = [
        { el: q(".p-dial")[0], d: -14 },
        { el: q(".p-disc-wrap")[0], d: -7 },
        { el: q(".p-portrait-wrap")[0], d: 9 },
        { el: q(".p-front")[0], d: 18 },
      ].map(({ el, d }) => ({ x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }), y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }), d }));
      const rx = gsap.quickTo(fig, "rotationY", { duration: 1.4, ease: "power3.out" });
      const ry = gsap.quickTo(fig, "rotationX", { duration: 1.4, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        const nx = (e.clientX / innerWidth) * 2 - 1;
        const ny = (e.clientY / innerHeight) * 2 - 1;
        layers.forEach((l) => {
          l.x(nx * l.d);
          l.y(ny * l.d * 0.6);
        });
        rx(nx * 5);
        ry(-ny * 4);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      off = () => window.removeEventListener("pointermove", onMove);
    }

    /* scroll away: the composition sinks and the dial keeps turning */
    const scroll = still
      ? null
      : gsap
          .timeline({ scrollTrigger: { trigger: st, start: "top top+=80", end: "bottom top", scrub: 0.6 } })
          .to(fig, { yPercent: 12, scale: 0.94, ease: "none" }, 0)
          .to(q(".p-dial svg"), { rotate: 50, ease: "none" }, 0);

    const onResize = () => place();
    window.addEventListener("resize", onResize);
    return () => {
      unready();
      off();
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", onResize);
      scroll?.scrollTrigger?.kill();
      scroll?.kill();
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <div ref={stage} className="relative mx-auto w-full max-w-[38rem] [perspective:1400px]">
      <div ref={figure} className="relative mx-auto aspect-[1104/1540] [transform-style:preserve-3d]" style={{ width: "min(82%, calc((100svh - 19rem) * 0.717))" }}>
        {/* far layer: instrument dial */}
        <div className="p-dial pointer-events-none absolute z-[1] text-fg" style={{ left: `${CX - RX * 1.3}%`, top: `${CY - RY * 1.3}%`, width: `${RX * 2.6}%`, height: `${RY * 2.6}%` }}>
          <DialRing className="size-full animate-[spin_120s_linear_infinite]" />
        </div>

        {/* warm light behind the head, so dark hair reads against the dark page */}
        <div className="p-glow pointer-events-none absolute z-[2]" style={{ left: "-10%", top: "-12%", width: "120%", height: "80%", background: "radial-gradient(45% 45% at 50% 50%, rgb(255 140 70 / 0.22), transparent 70%)" }} />

        {/* the disc */}
        <div className="p-disc-wrap absolute z-[4]" style={DISC}>
          <div className="p-disc relative size-full overflow-hidden rounded-full" style={{ boxShadow: "0 0 0 1px rgb(255 154 82 / 0.35), 0 60px 120px -40px rgb(255 106 31 / 0.45)" }}>
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 38%, #f08a4b 0%, #d8622a 16%, #8f3512 40%, #3b1608 68%, #160a05 100%)" }} />
            {/* range rings */}
            <svg viewBox="-100 -100 200 200" className="absolute inset-0 size-full" aria-hidden="true">
              {[22, 40, 58, 76, 94].map((r) => (
                <circle key={r} r={r} fill="none" stroke="#ffd9bd" strokeOpacity={0.1 + (r === 58 ? 0.06 : 0)} strokeWidth="0.4" strokeDasharray={r % 2 ? "1 2" : undefined} />
              ))}
              {Array.from({ length: 36 }, (_, i) => {
                const a = (i * 10 * Math.PI) / 180;
                return Array.from({ length: 9 }, (_, j) => {
                  const r = 14 + j * 9.6;
                  return <circle key={`${i}-${j}`} cx={(r * Math.cos(a)).toFixed(1)} cy={(r * Math.sin(a)).toFixed(1)} r={0.55} fill="#ffe3cf" fillOpacity={0.16} />;
                });
              })}
              <line x1="-100" y1="0" x2="100" y2="0" stroke="#ffd9bd" strokeOpacity="0.08" strokeWidth="0.3" />
              <line x1="0" y1="-100" x2="0" y2="100" stroke="#ffd9bd" strokeOpacity="0.08" strokeWidth="0.3" />
            </svg>
            {/* LiDAR sweep */}
            <div className="absolute inset-0 animate-[spin_7s_linear_infinite]" style={{ background: "conic-gradient(from 0deg, transparent 0deg, transparent 290deg, rgb(255 214 180 / 0.05) 320deg, rgb(255 226 200 / 0.42) 359deg, transparent 360deg)" }} />
            <div className="absolute inset-0 rounded-full" style={{ boxShadow: "inset 0 0 90px 10px rgb(0 0 0 / 0.55), inset 0 -40px 80px rgb(0 0 0 / 0.5)" }} />
          </div>
        </div>

        {/* contact shadow cast on the disc (masked to the disc, offset away from the light) */}
        <div className="p-shadow pointer-events-none absolute inset-0 z-[5]" style={discMask}>
          <Image src="/images/portrait/yousef-sayed.png" alt="" width={1104} height={1540} sizes="(min-width: 1024px) 32rem, 80vw" className="absolute inset-0 size-full translate-x-[3.5%] translate-y-[2.5%] opacity-55 blur-[10px] brightness-0" aria-hidden="true" />
        </div>

        {/* the portrait: inside the disc, and popping out above it */}
        <div className="p-portrait-wrap absolute inset-0 z-[6]">
          <div className="p-portrait size-full" style={popOutMask}>
            <Image
              src="/images/portrait/yousef-sayed.png"
              alt={alt}
              width={1104}
              height={1540}
              priority
              quality={95}
              sizes="(min-width: 1024px) 32rem, 80vw"
              className="size-full select-none"
              style={{ filter: "drop-shadow(0 0 1px rgb(255 214 176 / 0.55)) drop-shadow(0 18px 30px rgb(0 0 0 / 0.35))" }}
              draggable={false}
            />
          </div>
        </div>

        {/* annotation bounding box: a nod to labeling AV data */}
        <div className="p-box pointer-events-none absolute z-[7]" style={{ left: "17.5%", top: "1%", width: "65%", height: "56%" }} aria-hidden="true">
          {["start-0 top-0 border-s border-t", "end-0 top-0 border-e border-t", "start-0 bottom-0 border-s border-b", "end-0 bottom-0 border-e border-b"].map((c) => (
            <span key={c} className={`absolute size-5 border-amber ${c}`} style={{ borderWidth: undefined }} />
          ))}
          <span className="p-box-scan absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-amber to-transparent opacity-70" />
          <span dir="ltr" className="absolute -top-7 start-0 flex items-center gap-2 whitespace-nowrap rounded-sm bg-amber px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink">
            <span className="size-1.5 rounded-full bg-ink" /> id 001 · yousef
          </span>
        </div>

        {/* orbit: one ellipse, split into far and near halves */}
        <svg className="pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx={CX} cy={CY + RY * 0.18} rx={RX * 1.16} ry={RY * 0.3 * 1} fill="none" stroke="var(--color-fg)" strokeOpacity="0.22" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="p-front pointer-events-none absolute inset-0 z-[8]">
          <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path
              d={`M ${CX - RX * 1.16} ${CY + RY * 0.18} A ${RX * 1.16} ${RY * 0.3} 0 0 0 ${CX + RX * 1.16} ${CY + RY * 0.18}`}
              fill="none"
              stroke="var(--color-amber)"
              strokeOpacity="0.75"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <ul className="contents" aria-hidden="true">
          {chips.map((c) => (
            <li key={c.label} className="orbit-chip pointer-events-none absolute top-0 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgb(240_232_218/0.16)] bg-[rgb(18_17_16/0.78)] px-2.5 py-1 text-[11px] font-medium text-fg shadow-lg backdrop-blur-md will-change-transform" style={{ left: 0 }}>
              {c.brand ? <Brand name={c.brand} size={12} colored /> : <span className="size-1.5 rounded-full bg-amber" />}
              <span>{c.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
