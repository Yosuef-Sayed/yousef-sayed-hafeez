"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, dirSign, reducedMotion } from "@/lib/motion";

/**
 * One place for the site's shared scroll reveals, driven by data attributes
 * rendered on the server:
 *   data-reveal="lines" | "words" | "up" | "fade" | "clip" | "scale"
 *   data-count="160"         number counter
 *   data-speed="0.2"         scrubbed parallax (positive = slower than scroll)
 *   data-delay="0.2"         extra delay (s)
 * Sections with bespoke choreography (hero, experience, work…) own their timelines.
 */
export default function Animator() {
  const pathname = usePathname();

  useEffect(() => {
    if (reducedMotion()) {
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        el.textContent = el.dataset.countFormat ?? el.dataset.count ?? el.textContent;
      });
      return;
    }
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const type = el.dataset.reveal;
        const delay = Number(el.dataset.delay ?? 0);
        const trigger = { trigger: el, start: el.dataset.start ?? "top 88%", once: true };
        switch (type) {
          case "lines":
            gsap.to(el.querySelectorAll(".line-inner"), { y: 0, duration: 1.25, stagger: 0.09, delay, scrollTrigger: trigger });
            break;
          case "words":
            gsap.to(el.querySelectorAll(".word-inner"), { y: 0, duration: 1.1, stagger: 0.035, delay, scrollTrigger: trigger });
            break;
          case "up":
            gsap.fromTo(el, { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 1.2, delay, scrollTrigger: trigger });
            break;
          case "fade":
            gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.4, ease: "power2.out", delay, scrollTrigger: trigger });
            break;
          case "clip": {
            const fromStart = dirSign() > 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";
            gsap.fromTo(el, { clipPath: fromStart }, { clipPath: "inset(0 0% 0 0%)", duration: 1.4, ease: "expo.inOut", delay, scrollTrigger: trigger });
            const img = el.querySelector("img");
            if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, delay, scrollTrigger: trigger });
            break;
          }
          case "scale":
            gsap.fromTo(el, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.3, delay, scrollTrigger: trigger });
            break;
        }
      });

      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const obj = { v: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = `${Math.round(obj.v)}${suffix}`),
          onComplete: () => (el.textContent = el.dataset.countFormat ?? `${target}${suffix}`),
        });
      });

      document.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = Number(el.dataset.speed);
        gsap.fromTo(
          el,
          { yPercent: -speed * 50 },
          { yPercent: speed * 50, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      window.clearTimeout(id);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
