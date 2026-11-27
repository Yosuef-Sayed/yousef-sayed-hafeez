"use client";

import { useEffect, useRef } from "react";
import { gsap, finePointer, reducedMotion } from "@/lib/motion";

/**
 * Crosshair cursor (fine pointers only).
 * - grows over links/buttons, shows a label from data-cursor="…"
 * - pulls elements marked data-magnetic toward the pointer
 */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!finePointer()) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");
    const instant = reducedMotion();
    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const ringPos = { ...pos };
    let visible = false;
    let magnet: HTMLElement | null = null;

    const setVisible = (v: boolean) => {
      if (v === visible) return;
      visible = v;
      gsap.to(root.current, { opacity: v ? 1 : 0, duration: 0.3 });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const mx = (e.clientX - (r.left + r.width / 2)) * 0.3;
        const my = (e.clientY - (r.top + r.height / 2)) * 0.3;
        gsap.to(magnet, { x: mx, y: my, duration: 0.6, ease: "power3.out" });
      }
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const interactive = t.closest<HTMLElement>("a, button, [role='button'], [data-cursor], label, select, summary");
      const text = t.closest<HTMLElement>("input, textarea");
      const text_label = interactive?.dataset.cursor ?? "";
      root.current?.classList.toggle("is-hover", !!interactive && !text);
      root.current?.classList.toggle("is-text", !!text);
      root.current?.classList.toggle("has-label", !!text_label);
      if (label.current) label.current.textContent = text_label;
      const m = t.closest<HTMLElement>("[data-magnetic]");
      if (m !== magnet) {
        if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
        magnet = m;
      }
    };

    const onDown = () => root.current?.classList.add("is-down");
    const onUp = () => root.current?.classList.remove("is-down");
    const onLeave = () => setVisible(false);

    const tick = () => {
      const k = instant ? 1 : 0.2;
      ringPos.x += (pos.x - ringPos.x) * k;
      ringPos.y += (pos.y - ringPos.y) * k;
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    };

    gsap.ticker.add(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      gsap.ticker.remove(tick);
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={root} dir="ltr" className="cursor pointer-events-none fixed inset-0 z-[100] opacity-0 mix-blend-difference" aria-hidden="true">
      {/* Physical coordinates on purpose: pointer positions are always left/top based.
          dir="ltr" + explicit left/top keep the centring margins working in RTL pages,
          where an auto-positioned box would otherwise anchor to its right edge. */}
      <div ref={ring} className="cursor-ring absolute top-0" style={{ left: 0 }}>
        <div className="cursor-ring-inner">
          <span className="cursor-tick t" />
          <span className="cursor-tick r" />
          <span className="cursor-tick b" />
          <span className="cursor-tick l" />
          <span ref={label} className="cursor-label" dir="auto" />
        </div>
      </div>
      <div ref={dot} className="absolute top-0" style={{ left: 0 }}>
        <div className="cursor-dot" />
      </div>
      <style>{`
        .cursor-ring-inner{position:absolute;left:0;top:0;width:38px;height:38px;margin:-19px 0 0 -19px;border:1px solid #fff;border-radius:50%;
          transition:width .45s var(--ease-out-expo),height .45s var(--ease-out-expo),margin .45s var(--ease-out-expo),background-color .3s,border-color .3s;display:grid;place-items:center}
        .cursor-dot{position:absolute;left:0;top:0;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#fff;transition:transform .3s}
        .cursor-tick{position:absolute;background:#fff;transition:opacity .3s}
        .cursor-tick.t,.cursor-tick.b{width:1px;height:7px;left:50%}
        .cursor-tick.t{top:-8px}.cursor-tick.b{bottom:-8px}
        .cursor-tick.l,.cursor-tick.r{height:1px;width:7px;top:50%}
        .cursor-tick.l{left:-8px}.cursor-tick.r{right:-8px}
        .cursor-label{font:500 10px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:#000;opacity:0;transition:opacity .2s;white-space:nowrap}
        html[lang=ar] .cursor-label{font-family:var(--font-sans);font-size:12px;letter-spacing:0;text-transform:none}
        .cursor.is-hover .cursor-ring-inner{width:64px;height:64px;margin:-32px 0 0 -32px;background:rgba(255,255,255,.12)}
        .cursor.has-label .cursor-ring-inner{width:86px;height:86px;margin:-43px 0 0 -43px;background:#fff}
        .cursor.has-label .cursor-label{opacity:1}
        .cursor.is-hover .cursor-tick,.cursor.has-label .cursor-tick{opacity:0}
        .cursor.is-text .cursor-ring-inner{width:4px;height:28px;margin:-14px 0 0 -2px;border-radius:2px}
        .cursor.is-text .cursor-tick{opacity:0}
        .cursor.is-down .cursor-dot{transform:scale(2.2)}
      `}</style>
    </div>
  );
}
