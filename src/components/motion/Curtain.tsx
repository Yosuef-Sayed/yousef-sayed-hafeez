"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Monogram from "@/assets/illustrations/Monogram";
import { LOCALE_COOKIE, hasLocale } from "@/i18n/config";
import { gsap, markReady, reducedMotion, lockScroll } from "@/lib/motion";

const VISITED = "ys-visited";
const CARRY = "ys-curtain";

/**
 * The site's single "layer" curtain:
 *  1. first visit: loader (monogram draws, counter runs) then the layer lifts away
 *  2. internal navigation: the layer slides in from the inline-start, the route
 *     changes underneath, then it lifts away
 *  3. language switch: same cover, then a full load of the other locale
 */
export default function Curtain({ label, locale }: { label: string; locale: string }) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const edge = useRef<SVGPathElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const caption = useRef<HTMLSpanElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef<null | (() => void)>(null);
  const busy = useRef(false);

  /* lift the layer off the page */
  const reveal = (fast = false) => {
    const tl = gsap.timeline({
      onComplete: () => {
        root.current?.setAttribute("data-state", "idle");
        lockScroll(false);
        busy.current = false;
        markReady();
      },
    });
    tl.to(root.current!.querySelectorAll(".curtain-content"), { opacity: 0, y: -30, duration: fast ? 0.3 : 0.5, ease: "power2.in" })
      .to(edge.current, { attr: { d: "M0 0 H100 V0 Q50 22 0 0 Z" }, duration: 0.5, ease: "power2.in" }, "<0.1")
      .to(panel.current, { yPercent: -100, duration: fast ? 0.9 : 1.15, ease: "expo.inOut" }, "<0.05")
      .to(edge.current, { attr: { d: "M0 0 H100 V0 Q50 0 0 0 Z" }, duration: 0.6, ease: "power2.out" }, "-=0.45");
    return tl;
  };

  /* slide the layer over the page from the inline-start */
  const cover = (text: string, then: () => void) => {
    if (busy.current) return;
    busy.current = true;
    if (reducedMotion()) return then();
    lockScroll(true);
    const rtl = document.documentElement.dir === "rtl";
    const el = root.current!;
    el.setAttribute("data-state", "active");
    if (caption.current) caption.current.textContent = text;
    gsap.set(el.querySelectorAll(".curtain-content"), { opacity: 0, y: 20 });
    gsap.set(el.querySelector(".curtain-loader"), { display: "none" });
    gsap.set(panel.current, { yPercent: 0, xPercent: rtl ? 100 : -100 });
    gsap
      .timeline({ onComplete: then })
      .to(panel.current, { xPercent: 0, duration: 0.85, ease: "expo.inOut" })
      .to(el.querySelectorAll(".curtain-content"), { opacity: 1, y: 0, duration: 0.4 }, "-=0.25");
  };

  /* first load */
  useEffect(() => {
    const el = root.current!;
    const visited = sessionStorage.getItem(VISITED) === "1";
    const carried = sessionStorage.getItem(CARRY) === "1";
    sessionStorage.setItem(VISITED, "1");
    sessionStorage.removeItem(CARRY);

    if (reducedMotion()) {
      el.setAttribute("data-state", "idle");
      markReady();
      return;
    }
    lockScroll(true);
    if (visited || carried) {
      gsap.set(el.querySelector(".curtain-loader"), { display: "none" });
      const id = window.setTimeout(() => reveal(true), 150);
      return () => window.clearTimeout(id);
    }

    const ready = Promise.race([
      Promise.all([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => (document.readyState === "complete" ? r(0) : addEventListener("load", r, { once: true })))]),
      new Promise((r) => setTimeout(r, 2600)),
    ]);
    const paths = el.querySelectorAll<SVGPathElement>(".curtain-mono path");
    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    const obj = { v: 0 };
    const tl = gsap.timeline();
    tl.to(paths, { strokeDashoffset: 0, duration: 1.1, stagger: 0.18, ease: "power2.inOut" })
      .from(el.querySelector(".mono-dot"), { scale: 0, transformOrigin: "center", duration: 0.5, ease: "back.out(3)" }, "-=0.2")
      .to(obj, {
        v: 100,
        duration: 1.5,
        ease: "power2.inOut",
        onUpdate: () => {
          const v = Math.round(obj.v);
          if (counter.current) counter.current.textContent = String(v).padStart(3, "0");
          if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
        },
      }, 0);
    Promise.all([ready, tl.then()]).then(() => reveal());
    return () => {
      tl.kill();
    };
  }, []);

  /* route changed underneath a cover → lift it */
  useEffect(() => {
    if (pending.current) {
      pending.current = null;
      window.setTimeout(() => reveal(true), 80);
    }
  }, [pathname]);

  /* intercept internal links */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return; // files (CV PDFs…)
      if (url.pathname === location.pathname) return; // same page / hash
      const nextLocale = url.pathname.split("/")[1] ?? "";
      e.preventDefault();
      const text = a.dataset.transitionLabel ?? a.textContent?.trim().slice(0, 40) ?? "";
      if (hasLocale(nextLocale) && nextLocale !== locale) {
        document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
        try {
          localStorage.setItem(LOCALE_COOKIE, nextLocale);
          sessionStorage.setItem(CARRY, "1");
        } catch {}
        cover(text, () => window.location.assign(url.pathname + url.search + url.hash));
        return;
      }
      cover(text, () => {
        pending.current = () => {};
        router.push(url.pathname + url.search + url.hash, { scroll: false });
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [locale, router]);

  return (
    <div ref={root} className="curtain fixed inset-0 z-[90]" data-state="loading" aria-hidden="true">
      <div ref={panel} className="absolute inset-0 bg-ink text-fg will-change-transform">
        <div className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(60% 50% at 50% 55%, rgb(255 106 31 / 0.10), transparent 70%)" }} />
        <svg className="absolute inset-x-0 top-full h-[14vh] w-full text-ink" viewBox="0 0 100 22" preserveAspectRatio="none">
          <path ref={edge} d="M0 0 H100 V0 Q50 0 0 0 Z" fill="currentColor" />
        </svg>
        <div className="curtain-content absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center gap-8">
            <div className="curtain-loader flex flex-col items-center gap-8">
              <div className="relative grid place-items-center">
                <span className="absolute size-40 rounded-full border border-[var(--line)]" />
                <span className="absolute size-64 rounded-full border border-[var(--line)] opacity-50" />
                <Monogram size={88} className="curtain-mono relative" />
              </div>
              <div className="flex w-56 flex-col gap-3">
                <div className="flex items-baseline justify-between">
                  <span className="label text-fg-muted">{label}</span>
                  <span ref={counter} className="font-mono text-sm tabular text-amber" dir="ltr">000</span>
                </div>
                <span className="relative block h-px w-full bg-[var(--line-strong)]">
                  <span ref={bar} className="absolute inset-0 origin-left bg-amber rtl:origin-right" style={{ transform: "scaleX(0)" }} />
                </span>
              </div>
            </div>
            <span ref={caption} className="section-title text-[clamp(2rem,6vw,5rem)]" />
          </div>
        </div>
      </div>
      <noscript>
        <style>{`.curtain{display:none!important}`}</style>
      </noscript>
      <style>{`.curtain[data-state=idle]{visibility:hidden;pointer-events:none}`}</style>
    </div>
  );
}
