"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import Phone from "@/components/ui/Phone";
import { Brand, Icon } from "@/components/ui/Icon";
import { archive, projects } from "@/content/projects";
import { showcase, sites } from "@/content/showcase";
import BrowserStack from "@/components/ui/BrowserStack";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { formatRange } from "@/i18n/format";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/motion";

/**
 * Scroll-driven showcase: project stories on one side, a sticky phone on the
 * other. The phone's screen wipes to each project as its story crosses the centre.
 */
export default function Work({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const root = useRef<HTMLElement>(null);
  const [{ a: active, p: prev }, setPair] = useState({ a: 0, p: 0 });
  const setActive = (i: number) => setPair((s) => (s.a === i ? s : { a: i, p: s.a }));

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const blocks = el.querySelectorAll<HTMLElement>(".work-block");
      const triggers = Array.from(blocks).map((b, i) =>
        ScrollTrigger.create({ trigger: b, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(i) }),
      );
      return () => triggers.forEach((t) => t.kill());
    });
    if (!reducedMotion()) {
      el.querySelectorAll<HTMLElement>(".work-title").forEach((t) =>
        gsap.fromTo(t, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.3, scrollTrigger: { trigger: t, start: "top 85%", once: true } }),
      );
    }
    return () => mm.revert();
  }, []);

  // screen wipe on change (desktop phone)
  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    const screen = el.querySelector<HTMLElement>(`.phone-screen[data-i="${active}"]`);
    if (!screen) return;
    gsap.fromTo(screen, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "expo.inOut" });
    gsap.fromTo(screen.querySelector("img"), { scale: 1.15 }, { scale: 1, duration: 1.4, ease: "expo.out" });
  }, [active]);

  const current = projects[active];

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="relative bg-ink-2 py-[var(--spacing-section)]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 end-0 h-[60rem] w-[60rem] rounded-full opacity-30 blur-3xl transition-[background] duration-1000" style={{ background: `radial-gradient(circle, ${current.accent}40, transparent 60%)` }} />
      </div>

      <div className="container-x relative">
        <SectionHeader id="work-title" index={dict.work.index} label={dict.work.label} title={dict.work.title} intro={dict.work.intro} />

        {/* 01 — the grouped freelance web projects: one entry, shown first */}
        <article className="work-featured mt-16 grid items-center gap-12 border-t border-[var(--line)] pt-12 lg:mt-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:py-24" aria-labelledby="work-showcase-title">
          <div className="flex min-w-0 flex-col gap-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-fg-faint">
              <span className="font-mono text-amber" dir="ltr">01</span>
              <span className="h-px w-8 bg-[var(--line-strong)]" />
              <span>{showcase.kind[locale]}</span>
              <span className="chip border-amber/40 text-xs text-amber">{dict.showcase.badge}</span>
            </div>
            <a href={`/${locale}/work/${showcase.slug}`} className="group block" data-cursor={dict.work.view} data-transition-label={showcase.name[locale]}>
              <h3 id="work-showcase-title" className="work-title font-display text-[clamp(2.3rem,5.4vw,5.2rem)] font-semibold leading-[0.95] tracking-[-0.035em] transition-colors duration-500 group-hover:text-amber rtl:leading-[1.15] rtl:tracking-normal">
                {showcase.name[locale]}
              </h3>
            </a>
            <p className="max-w-xl text-[length:var(--text-lead)] text-fg-muted text-pretty">{showcase.tagline[locale]}</p>
            <ul className="flex flex-col divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {sites.map((site) => (
                <li key={site.id} className="flex items-center justify-between gap-4 py-3">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="size-2 shrink-0 rounded-full" style={{ background: site.accent }} />
                    <span className="truncate font-medium text-fg">{site.name[locale]}</span>
                    <span className="hidden truncate text-sm text-fg-faint sm:inline">{site.kind[locale]}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 text-fg-faint" dir="ltr">
                    {site.stack.includes("TypeScript") ? <Brand name="typescript" size={13} /> : <Brand name="javascript" size={13} />}
                    <Brand name="react" size={13} />
                    {site.stack.includes("Supabase") ? <Brand name="supabase" size={13} /> : <Brand name="youtube" size={13} />}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="label text-fg-faint">{formatRange(showcase.start, showcase.end, locale)}</span>
              <ul className="flex flex-wrap gap-1.5" dir="ltr">
                {["React", "TypeScript", "JavaScript", "Supabase", "Tailwind CSS"].map((t) => (
                  <li key={t} className="chip text-xs text-fg-muted">{t}</li>
                ))}
              </ul>
            </div>
            <a href={`/${locale}/work/${showcase.slug}`} className="btn btn-primary self-start" data-magnetic data-transition-label={showcase.name[locale]}>
              {dict.showcase.cta}
              <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="order-first min-w-0 lg:order-none">
            <BrowserStack locale={locale} visitLabel={dict.showcase.visit} externalLabel={dict.a11y.external} />
            <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-fg-faint">
              <Icon name="browser" size={16} />
              {dict.showcase.hint}
            </p>
          </div>
        </article>

        <div className="mt-8 grid gap-16 lg:mt-0 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <ol className="flex min-w-0 flex-col">
            {projects.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.slug} className="work-block flex min-h-0 flex-col justify-center border-t border-[var(--line)] py-12 lg:min-h-[78svh] lg:py-0">
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4 text-sm text-fg-faint">
                      <span className={`font-mono transition-colors ${on ? "text-amber" : ""}`} dir="ltr">
                        {String(i + 2).padStart(2, "0")}
                      </span>
                      <span className="h-px w-8 bg-[var(--line-strong)]" />
                      <span>{p.kind[locale]}</span>
                    </div>
                    <a href={`/${locale}/work/${p.slug}`} className="group block" data-cursor={dict.work.view} data-transition-label={p.name}>
                      <h3 className="work-title font-display text-[clamp(2.3rem,5.4vw,5.2rem)] font-semibold leading-[0.95] tracking-[-0.035em] transition-colors duration-500 group-hover:text-amber rtl:leading-[1.05] rtl:tracking-[-0.02em]">
                        <bdi>{p.name}</bdi>
                      </h3>
                    </a>
                    <p className="max-w-xl text-[length:var(--text-lead)] text-fg-muted text-pretty">{p.tagline[locale]}</p>

                    {/* mobile/tablet: the screens live inline */}
                    <div className="flex gap-4 overflow-x-auto pb-2 lg:hidden" data-lenis-prevent>
                      {p.shots.slice(0, 3).map((s) => (
                        <Phone key={s.src} className="w-40 shrink-0 sm:w-48">
                          <Image src={s.src} alt={s.alt[locale]} width={s.w} height={s.h} sizes="12rem" className="size-full object-cover object-top" />
                        </Phone>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                      <span className="label text-fg-faint">{formatRange(p.start, p.end, locale)}</span>
                      <ul className="flex flex-wrap gap-1.5" dir="ltr">
                        {p.stack.slice(0, 5).map((s) => (
                          <li key={s} className="chip text-xs text-fg-muted">{s}</li>
                        ))}
                      </ul>
                    </div>
                    <a href={`/${locale}/work/${p.slug}`} className="btn btn-ghost self-start" data-magnetic data-transition-label={p.name}>
                      {dict.work.open}
                      <Icon name="arrow" size={18} />
                    </a>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* sticky device (desktop) */}
          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="sticky top-0 flex h-[100svh] items-center justify-center">
              <div className="relative w-[min(19rem,23vw)]">
                <Phone glow={current.accent}>
                  {projects.map((p, i) => (
                    <div key={p.slug} data-i={i} className="phone-screen absolute inset-0" style={{ zIndex: i === active ? 3 : i === prev ? 2 : 1, visibility: i === active || i === prev ? "visible" : "hidden" }}>
                      <Image src={p.shots[0].src} alt="" width={p.shots[0].w} height={p.shots[0].h} sizes="20rem" className="size-full object-cover object-top" />
                    </div>
                  ))}
                </Phone>
                <div className="absolute -end-10 -top-8 grid size-20 place-items-center overflow-hidden rounded-[1.4rem] bg-ink-3 shadow-2xl ring-1 ring-white/10 transition-transform duration-700" key={current.slug}>
                  <Image src={current.icon.src} alt="" width={current.icon.w} height={current.icon.h} sizes="5rem" className={current.icon.wide ? "h-full w-auto max-w-none object-cover" : "size-full object-cover"} />
                </div>
                <div className="absolute -bottom-14 inset-x-0 flex items-center justify-between font-mono text-xs text-fg-faint" dir="ltr">
                  <span className="text-amber">{String(active + 2).padStart(2, "0")}</span>
                  <span className="mx-3 h-px flex-1 bg-[var(--line-strong)]">
                    <span className="block h-px bg-amber transition-[width] duration-700" style={{ width: `${((active + 2) / (projects.length + 1)) * 100}%` }} />
                  </span>
                  <span>{String(projects.length + 1).padStart(2, "0")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* archive */}
        <div className="mt-20 border-t border-[var(--line)] pt-10">
          <p className="label mb-6 text-fg-faint">{dict.work.archiveTitle}</p>
          <ul className="grid gap-4 md:grid-cols-2">
            {archive.map((r) => (
              <li key={r.name}>
                <a href={r.href} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-6 rounded-2xl border border-[var(--line)] p-6 transition-colors hover:border-[var(--line-strong)] hover:bg-ink-3">
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-lg text-fg" dir="ltr">{r.name}</span>
                    <span className="text-fg-muted">{r.body[locale]}</span>
                    <span className="label text-fg-faint">{r.year}</span>
                  </div>
                  <Icon name="arrowUpRight" size={20} className="mt-1 shrink-0 text-fg-faint transition-colors group-hover:text-amber" />
                  <span className="sr-only">({dict.a11y.external})</span>
                </a>
              </li>
            ))}
            <li>
              <a href="https://github.com/Yosuef-Sayed" target="_blank" rel="noopener noreferrer me" className="group flex h-full items-center justify-between gap-6 rounded-2xl border border-dashed border-[var(--line-strong)] p-6 transition-colors hover:border-amber">
                <span className="text-lg font-medium">{dict.work.more}</span>
                <Icon name="arrowUpRight" size={20} className="text-fg-faint transition-colors group-hover:text-amber" />
                <span className="sr-only">({dict.a11y.external})</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
