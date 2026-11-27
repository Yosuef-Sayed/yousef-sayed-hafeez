"use client";

import { useEffect, useRef } from "react";
import Portrait from "./Portrait";
import { Icon } from "@/components/ui/Icon";
import LocalTime from "@/components/ui/LocalTime";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { profile } from "@/content/profile";
import type { BrandKey } from "@/assets/icons/brands";
import { gsap, onReady, reducedMotion } from "@/lib/motion";

const ORBIT_BRANDS: Record<string, BrandKey | undefined> = { Flutter: "flutter", Dart: "dart", Supabase: "supabase", Gemini: "gemini", "pub.dev": "dart" };

export default function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const root = useRef<HTMLElement>(null);
  const roles = profile.roles[locale];
  const [first, last] = profile.name[locale].split(" ");
  const splitLetters = locale === "en"; // never split Arabic into letters: it breaks joining

  useEffect(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      // start below the mask's extended ink window (see .ink-mask in globals.css)
      gsap.set(q(".h-letter"), { yPercent: 150 });
      gsap.set(q(".h-fade"), { opacity: 0, y: 28 });
      gsap.set(q(".h-rule"), { scaleX: 0 });
    }, el);

    const unready = onReady(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to(q(".h-letter"), { yPercent: 0, duration: 1.5, stagger: 0.045 }, 0.15)
        .to(q(".h-rule"), { scaleX: 1, duration: 1.4, ease: "expo.inOut" }, 0.3)
        .to(q(".h-fade"), { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.6);
    });

    // role ticker
    const items = q<HTMLElement>(".h-role");
    let i = 0;
    const id = window.setInterval(() => {
      const cur = items[i % items.length];
      const next = items[(i + 1) % items.length];
      gsap.to(cur, { yPercent: -110, opacity: 0, duration: 0.8, ease: "expo.inOut" });
      gsap.fromTo(next, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "expo.inOut" });
      i++;
    }, 2800);

    // name drifts apart as you leave the hero
    const drift = gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.5 } })
      .to(q(".h-name-1"), { xPercent: locale === "ar" ? 6 : -6, ease: "none" }, 0)
      .to(q(".h-name-2"), { xPercent: locale === "ar" ? -10 : 10, ease: "none" }, 0);

    return () => {
      unready();
      window.clearInterval(id);
      drift.scrollTrigger?.kill();
      drift.kill();
      ctx.revert();
    };
  }, [locale]);

  const word = (text: string, cls: string) =>
    splitLetters ? (
      <span className={`ink-mask inline-flex ${cls}`} aria-hidden="true">
        {text.split("").map((ch, i) => (
          <span key={i} className="h-letter inline-block">
            {ch}
          </span>
        ))}
      </span>
    ) : (
      <span className={`ink-mask inline-block ${cls}`} aria-hidden="true">
        <span className="h-letter inline-block">{text}</span>
      </span>
    );

  return (
    <section ref={root} id="top" className="relative isolate min-h-[100svh] overflow-hidden pt-24 grain" aria-labelledby="hero-name">
      {/* background: blueprint grid + vignette */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
            backgroundSize: "clamp(48px, 6vw, 88px) clamp(48px, 6vw, 88px)",
            maskImage: "radial-gradient(80% 70% at 60% 40%, #000 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(80% 70% at 60% 40%, #000 30%, transparent 80%)",
          }}
        />
        <div className="absolute inset-0" style={{ background: "radial-gradient(60% 60% at 70% 45%, rgb(255 106 31 / 0.08), transparent 70%)" }} />
      </div>

      <div className="container-x grid min-h-[calc(100svh-12rem)] grid-cols-1 items-center gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-4">
        <div className="relative z-10 order-2 flex flex-col gap-7 pb-10 lg:order-1 lg:pb-12">
          <p className="h-fade label flex items-center gap-3 text-fg-muted">
            <span className="h-rule inline-block h-px w-10 origin-left bg-amber rtl:origin-right" />
            {dict.hero.eyebrow}
          </p>

          <h1 id="hero-name" className="font-display text-[length:var(--text-hero)] font-[680] leading-[0.86] tracking-[-0.045em] rtl:font-bold rtl:leading-[1.08] rtl:tracking-normal">
            <span className="sr-only">{profile.name[locale]}</span>
            <span className="block">
              <span className="h-fade accent block text-[0.24em] leading-none text-fg-muted" aria-hidden="true">
                {dict.hero.hello}
              </span>
            </span>
            <span className="h-name-1 block">{word(first, "")}</span>
            <span className="h-name-2 block ps-[0.6em] rtl:ps-[0.9em]">{word(last, "accent text-amber")}</span>
          </h1>

          <div className="h-fade flex h-8 items-center gap-3 overflow-hidden text-lg text-fg">
            <span className="size-2 shrink-0 animate-[pulse-dot_2.4s_ease-in-out_infinite] rounded-full bg-amber" aria-hidden="true" />
            <span className="relative block h-8 flex-1 overflow-hidden" aria-live="off">
              <span className="sr-only">{roles.join(" · ")}</span>
              {roles.map((r, i) => (
                <span key={r} aria-hidden="true" className="h-role absolute inset-0 truncate font-medium" style={{ opacity: i === 0 ? 1 : 0 }}>
                  {r}
                </span>
              ))}
            </span>
          </div>

          <p className="h-fade max-w-[36rem] text-[length:var(--text-lead)] leading-relaxed text-fg-muted text-pretty">{dict.hero.lead}</p>

          <div className="h-fade flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-primary" data-magnetic data-cursor={dict.work.view}>
              {dict.hero.explore}
              <Icon name="arrow" size={18} />
            </a>
            <span className="inline-flex items-center">
              <a href={profile.cv[locale]} target="_blank" rel="noopener" className="btn btn-ghost rounded-e-none border-e-0" type="application/pdf">
                <Icon name="file" size={18} />
                {dict.hero.viewCv}
                <span className="sr-only">({dict.a11y.external})</span>
              </a>
              <a href={profile.cv[locale]} download className="btn btn-ghost rounded-s-none px-4" aria-label={dict.hero.download} title={dict.hero.download}>
                <Icon name="download" size={18} />
              </a>
            </span>
            <a href="#contact" className="link-underline ms-2 py-2 font-medium text-fg">
              {dict.hero.contact}
            </a>
          </div>
        </div>

        <div className="relative order-1 lg:order-2">
          <Portrait alt={dict.a11y.portrait} chips={dict.hero.orbit.map((label) => ({ label, brand: ORBIT_BRANDS[label] }))} />
        </div>
      </div>

      {/* status strip */}
      <div className="h-fade container-x relative z-10 pb-16">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[var(--line)] pt-5 text-sm md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div className="flex flex-col gap-1">
            <dt className="label text-fg-faint">{dict.hero.currently}</dt>
            <dd className="text-fg">{profile.currently[locale]}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="label text-fg-faint">{dict.hero.based}</dt>
            <dd className="text-fg">{profile.location[locale]}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="label text-fg-faint">{dict.contact.localTime}</dt>
            <dd className="text-fg">
              <LocalTime locale={locale} />
            </dd>
          </div>
          <div className="hidden items-end justify-end md:flex">
            <a href="#about" className="label flex items-center gap-3 text-fg-muted transition-colors hover:text-amber">
              {dict.a11y.scrollHint}
              <span className="relative block h-8 w-px overflow-hidden bg-[var(--line-strong)]">
                <span className="absolute inset-x-0 top-0 h-3 animate-[scrollcue_1.8s_var(--ease-in-out-quart)_infinite] bg-amber" />
              </span>
            </a>
          </div>
        </dl>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(300%)}}`}</style>
    </section>
  );
}
