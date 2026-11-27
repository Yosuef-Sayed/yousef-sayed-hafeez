"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Icon } from "./Icon";
import { gsap, lockScroll, reducedMotion } from "@/lib/motion";
import type { Dictionary } from "@/i18n/dictionary";

export type LightboxItem = {
  id: string;
  src: string;
  w: number;
  h: number;
  alt: string;
  title: string;
  subtitle?: string;
  panel?: ReactNode;
};

const MIN = 1;
const MAX = 5;

/**
 * Full-screen viewer: original-quality image, zoom (buttons, wheel, pinch, double-tap),
 * drag to pan, swipe/arrow navigation (mirrored in RTL), focus trap, Esc to close.
 */
export default function Lightbox({
  items,
  index,
  onIndex,
  onClose,
  labels,
  origin,
}: {
  items: LightboxItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  labels: Dictionary["lightbox"];
  origin?: DOMRect | null;
}) {
  const dialog = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [view, setView] = useState({ s: 1, x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const [dragging, setDragging] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ startX: number; startY: number; vx: number; vy: number; dist: number; s: number; moved: boolean } | null>(null);
  const item = items[index];
  const rtl = typeof document !== "undefined" && document.documentElement.dir === "rtl";
  const titleId = `lb-title-${item.id}`;

  const clamp = useCallback((s: number, x: number, y: number) => {
    const el = stage.current;
    if (!el || s <= 1) return { s: Math.max(MIN, s), x: 0, y: 0 };
    const mx = (el.clientWidth * (s - 1)) / 2;
    const my = (el.clientHeight * (s - 1)) / 2;
    return { s: Math.min(MAX, s), x: Math.max(-mx, Math.min(mx, x)), y: Math.max(-my, Math.min(my, y)) };
  }, []);

  const zoomTo = useCallback((s: number) => setView((v) => clamp(s, v.x * (s / v.s), v.y * (s / v.s))), [clamp]);
  const go = useCallback((d: 1 | -1) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  // open: lock scroll, focus, enter animation (from the clicked card when known)
  useLayoutEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeBtn.current?.focus();
    if (!reducedMotion()) {
      gsap.fromTo(dialog.current, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" });
      const frame = stage.current?.querySelector<HTMLElement>(".lb-frame");
      if (frame && origin) {
        const r = frame.getBoundingClientRect();
        gsap.fromTo(
          frame,
          { x: origin.left + origin.width / 2 - (r.left + r.width / 2), y: origin.top + origin.height / 2 - (r.top + r.height / 2), scale: Math.min(origin.width / r.width, origin.height / r.height) },
          { x: 0, y: 0, scale: 1, duration: 0.9, ease: "expo.out" },
        );
      }
      gsap.fromTo(dialog.current!.querySelectorAll(".lb-ui"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, delay: 0.15 });
    }
    return () => {
      lockScroll(false);
      prev?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // new item: reset view (state reset during render, no effect needed)
  const [shown, setShown] = useState(index);
  if (shown !== index) {
    setShown(index);
    setView({ s: 1, x: 0, y: 0 });
    setLoaded(false);
  }

  const close = useCallback(() => {
    if (reducedMotion()) return onClose();
    gsap.to(dialog.current, { opacity: 0, duration: 0.3, ease: "power2.in", onComplete: onClose });
  }, [onClose]);

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      else if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
      else if (e.key === "+" || e.key === "=") zoomTo(view.s + 0.5);
      else if (e.key === "-") zoomTo(view.s - 0.5);
      else if (e.key === "0") setView({ s: 1, x: 0, y: 0 });
      else if (e.key === "Tab") {
        const f = dialog.current!.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close, go, rtl, view.s, zoomTo]);

  // wheel zoom
  useEffect(() => {
    const el = stage.current!;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setView((v) => clamp(v.s * (e.deltaY < 0 ? 1.12 : 1 / 1.12), v.x, v.y));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [clamp]);

  // pointer: pan, pinch, swipe
  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    setDragging(true);
    gesture.current = {
      startX: e.clientX,
      startY: e.clientY,
      vx: view.x,
      vy: view.y,
      dist: pts.length === 2 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : 0,
      s: view.s,
      moved: false,
    };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId) || !gesture.current) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    const pts = [...pointers.current.values()];
    if (pts.length === 2 && g.dist) {
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      setView((v) => clamp(g.s * (d / g.dist), v.x, v.y));
      g.moved = true;
      return;
    }
    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) g.moved = true;
    if (view.s > 1) setView((v) => clamp(v.s, g.vx + dx, g.vy + dy));
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const g = gesture.current;
    pointers.current.delete(e.pointerId);
    if (!g) return;
    const dx = e.clientX - g.startX;
    if (view.s <= 1 && pointers.current.size === 0 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - g.startY)) {
      // swipe toward the reading direction = next
      go((dx < 0) !== rtl ? 1 : -1);
    }
    if (pointers.current.size === 0) {
      gesture.current = null;
      setDragging(false);
    }
  };
  const onDoubleClick = () => setView((v) => (v.s > 1 ? { s: 1, x: 0, y: 0 } : clamp(2.5, 0, 0)));

  const ui = "lb-ui grid size-11 place-items-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-colors hover:border-amber hover:text-amber disabled:opacity-30";

  return createPortal(
    <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby={titleId} className="fixed inset-0 z-[95] flex flex-col bg-[rgb(8_7_6/0.94)] text-fg backdrop-blur-sm" data-lenis-prevent>
      {/* top bar */}
      <div className="lb-ui flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <p className="font-mono text-xs text-fg-muted" dir="ltr" aria-live="polite">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <p className="hidden text-xs text-fg-faint md:block">{labels.hint}</p>
        <button ref={closeBtn} type="button" onClick={close} className={ui} aria-label={labels.close}>
          <Icon name="close" size={20} />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* stage */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-16">
          <div
            ref={stage}
            className="relative flex size-full touch-none select-none items-center justify-center overflow-hidden"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onDoubleClick={onDoubleClick}
            style={{ cursor: view.s > 1 ? "grab" : "zoom-in" }}
            data-cursor={view.s > 1 ? "" : labels.zoomIn}
          >
            <div className="lb-frame relative max-h-full max-w-full" style={{ aspectRatio: `${item.w} / ${item.h}`, height: item.h / item.w > 0.8 ? "100%" : undefined, width: item.h / item.w > 0.8 ? undefined : "100%" }}>
              {!loaded ? <span className="absolute inset-0 animate-pulse rounded-lg bg-white/5" /> : null}
              {/* eslint-disable-next-line @next/next/no-img-element -- the original file, at full quality */}
              <img
                ref={img}
                key={item.src}
                src={item.src}
                alt={item.alt}
                width={item.w}
                height={item.h}
                onLoad={() => setLoaded(true)}
                draggable={false}
                className="size-full rounded-lg object-contain shadow-[0_40px_120px_-20px_rgb(0_0_0/0.9)] transition-[opacity] duration-500"
                style={{
                  transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.s})`,
                  transition: dragging ? "none" : "transform .45s cubic-bezier(.16,1,.3,1), opacity .5s",
                  opacity: loaded ? 1 : 0,
                }}
              />
            </div>
          </div>

          <button type="button" onClick={() => go(-1)} className={`${ui} absolute start-3 top-1/2 -translate-y-1/2 md:start-5`} aria-label={labels.prev}>
            <Icon name="arrow" size={20} className="rotate-180" />
          </button>
          <button type="button" onClick={() => go(1)} className={`${ui} absolute end-3 top-1/2 -translate-y-1/2 md:end-5`} aria-label={labels.next}>
            <Icon name="arrow" size={20} />
          </button>

          <div className="lb-ui absolute bottom-4 start-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/50 p-1.5 backdrop-blur-md rtl:translate-x-1/2">
            <button type="button" onClick={() => zoomTo(view.s - 0.5)} disabled={view.s <= MIN} className={`${ui} size-9 border-0`} aria-label={labels.zoomOut}>
              <Icon name="zoomOut" size={18} />
            </button>
            <span className="w-12 text-center font-mono text-xs tabular" dir="ltr">{Math.round(view.s * 100)}%</span>
            <button type="button" onClick={() => zoomTo(view.s + 0.5)} disabled={view.s >= MAX} className={`${ui} size-9 border-0`} aria-label={labels.zoomIn}>
              <Icon name="zoomIn" size={18} />
            </button>
            <button type="button" onClick={() => setView({ s: 1, x: 0, y: 0 })} disabled={view.s === 1} className={`${ui} size-9 border-0`} aria-label={labels.reset}>
              <Icon name="reset" size={18} />
            </button>
          </div>
        </div>

        {/* info panel */}
        <aside className="lb-ui max-h-[42svh] shrink-0 overflow-y-auto border-t border-white/10 bg-ink-2/80 p-6 lg:max-h-none lg:w-[24rem] lg:border-s lg:border-t-0 lg:p-8" data-lenis-prevent>
          <h2 id={titleId} className="text-2xl font-semibold leading-tight">{item.title}</h2>
          {item.subtitle ? <p className="mt-1 text-fg-muted">{item.subtitle}</p> : null}
          {item.panel}
        </aside>
      </div>

      {/* thumbnails */}
      {items.length > 1 ? (
        <div className="lb-ui hidden justify-center gap-2 border-t border-white/10 px-4 py-3 md:flex">
          {items.map((it, i) => (
            <button
              key={it.id}
              type="button"
              onClick={() => onIndex(i)}
              aria-label={`${it.title} (${i + 1} ${labels.of} ${items.length})`}
              aria-current={i === index ? "true" : undefined}
              className={`h-12 w-16 overflow-hidden rounded-md border transition-all ${i === index ? "border-amber opacity-100" : "border-white/10 opacity-50 hover:opacity-90"}`}
            >
              <Image src={it.src} alt="" width={it.w} height={it.h} sizes="4rem" quality={70} className="size-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>,
    document.body,
  );
}
