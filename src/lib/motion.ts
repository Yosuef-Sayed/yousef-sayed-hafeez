"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "expo.out", duration: 1 });
}

export { gsap, ScrollTrigger };

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const isRTL = () => typeof document !== "undefined" && document.documentElement.dir === "rtl";

/** +1 in LTR, -1 in RTL: multiply any horizontal motion by this. */
export const dirSign = () => (isRTL() ? -1 : 1);

/* ── shared Lenis instance ── */
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

export function scrollToTarget(target: string | HTMLElement | number, immediate = false) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el === null) return;
  if (lenis) {
    // `force`: an immediate jump must also work while Lenis is stopped (the page
    // transition curtain stops it), otherwise the new page keeps the old scroll.
    lenis.scrollTo(el as HTMLElement | number, { offset: typeof el === "number" ? 0 : -16, duration: immediate ? 0 : 1.6, immediate, force: immediate });
    if (immediate && typeof el === "number") window.scrollTo(0, el);
  } else if (typeof el === "number") {
    window.scrollTo({ top: el, behavior: immediate || reducedMotion() ? "auto" : "smooth" });
  } else {
    el.scrollIntoView({ behavior: immediate || reducedMotion() ? "auto" : "smooth", block: "start" });
  }
}

export function lockScroll(lock: boolean) {
  if (lenis) {
    if (lock) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = lock ? "hidden" : "";
}

/* ── app readiness (loader finished) ── */
declare global {
  interface Window {
    __ysReady?: boolean;
  }
}
export function onReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (window.__ysReady) {
    cb();
    return () => {};
  }
  const h = () => cb();
  window.addEventListener("ys:ready", h, { once: true });
  return () => window.removeEventListener("ys:ready", h);
}
export function markReady() {
  window.__ysReady = true;
  window.dispatchEvent(new Event("ys:ready"));
}
