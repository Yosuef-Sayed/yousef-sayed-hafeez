"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import { Icon } from "@/components/ui/Icon";
import { SensorSweep, FlowWire } from "@/assets/illustrations/Sensors";
import { experience } from "@/content/experience";
import { getProject } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { formatRange } from "@/i18n/format";
import { gsap, ScrollTrigger, dirSign, reducedMotion } from "@/lib/motion";

const YEARS = ["2024", "2025", "2026"];

function Visual({ id }: { id: string }) {
  if (id === "meeg") return <SensorSweep className="h-full w-full text-fg" />;
  if (id === "athathi") return <FlowWire className="h-full w-full text-fg" />;
  const project = getProject(id === "ibm-2025" ? "edutech" : "ibwallet");
  if (!project) return null;
  return (
    <div className="relative grid h-full place-items-center">
      <div className="absolute size-28 rounded-full" style={{ background: `radial-gradient(circle, ${project.accent}55, transparent 70%)` }} />
      <Image src={project.icon.src} alt="" width={96} height={96} className="relative size-20 rounded-[1.4rem] object-cover shadow-2xl ring-1 ring-white/10" />
    </div>
  );
}

export default function Experience({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    // same query as the `pin` variant in globals.css: wide, tall enough, motion allowed
    mm.add("(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const distance = () => Math.max(0, t.scrollWidth - t.clientWidth);
      const tween = gsap.to(t, {
        x: () => -distance() * dirSign(),
        ease: "none",
        scrollTrigger: {
          trigger: el.querySelector(".exp-pin"),
          start: "top top+=88",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      // cards lean in as they enter the frame
      t.querySelectorAll<HTMLElement>(".exp-card").forEach((card) => {
        const strokes = card.querySelectorAll(".draw");
        if (!strokes.length) return; // project-icon visuals have nothing to draw
        gsap.fromTo(
          strokes,
          { strokeDasharray: 400, strokeDashoffset: 400 },
          {
            strokeDashoffset: 0,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: dirSign() > 0 ? "left 85%" : "right 15%", once: true },
          },
        );
      });
      return () => tween.scrollTrigger?.kill();
    });
    mm.add("(max-width: 1023px), (max-height: 759.98px), (prefers-reduced-motion: reduce)", () => {
      if (reducedMotion()) return;
      el.querySelectorAll<HTMLElement>(".exp-card").forEach((card) =>
        gsap.fromTo(card, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, scrollTrigger: { trigger: card, start: "top 88%", once: true } }),
      );
    });
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      clearTimeout(id);
      mm.revert();
    };
  }, []);

  return (
    <section ref={root} id="experience" aria-labelledby="experience-title" className="relative bg-ink pt-[var(--spacing-section)] pb-16 pin:pb-0">
      <div className="container-x">
        <SectionHeader id="experience-title" index={dict.experience.index} label={dict.experience.label} title={dict.experience.title} intro={dict.experience.intro} />
      </div>

      <div className="exp-pin relative mt-14 pin:flex pin:h-[calc(100svh-88px)] pin:flex-col pin:justify-center">
        <ol
          ref={track}
          className="container-x flex flex-col gap-6 unpinned-lg:grid unpinned-lg:grid-cols-2 pin:max-w-none pin:flex-row pin:gap-8 pin:overflow-visible pin:pe-[30vw]"
          style={{ paddingInlineStart: "max(var(--spacing-gutter), calc((100vw - 92rem) / 2 + var(--spacing-gutter)))" }}
        >
          {experience.map((x, i) => {
            const project = x.project ? getProject(x.project) : null;
            return (
              <li key={x.id} className="exp-card group relative flex shrink-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--line)] bg-ink-2 pin:min-h-[min(44rem,calc(100svh-14rem))] pin:w-[min(40rem,46vw)]">
                <div className="relative h-32 shrink-0 overflow-hidden border-b border-[var(--line)] bg-ink-3 px-6 py-3 pin:h-28 short:h-[4.5rem]">
                  <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(var(--line-strong) 1px, transparent 1px)", backgroundSize: "14px 14px" }} />
                  <span className="absolute left-6 top-4 font-mono text-xs text-fg-faint">
                    <bdi dir="ltr">{String(i + 1).padStart(2, "0")} / {String(experience.length).padStart(2, "0")}</bdi>
                  </span>
                  {x.end === null ? (
                    <span className="absolute right-5 top-4 z-10 flex items-center gap-2 rounded-full bg-amber/15 px-2.5 py-1 text-xs font-medium text-amber">
                      <span className="size-1.5 animate-[pulse-dot_2s_infinite] rounded-full bg-amber" />
                      {dict.hero.currently}
                    </span>
                  ) : null}
                  <div className="relative mx-auto h-full max-w-[14rem]">
                    <Visual id={x.id} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3.5 p-6 short:gap-3 short:p-5">
                  <p className="label text-amber">{formatRange(x.start, x.end, locale)}</p>
                  <div>
                    <h3 className="text-[clamp(1.3rem,1.9vw,1.7rem)] font-semibold leading-tight">{x.role[locale]}</h3>
                    <p className="mt-1.5 text-fg-muted">
                      <bdi>{x.org}</bdi>
                      {x.orgNote ? <span className="opacity-70"> · {x.orgNote[locale]}</span> : null}
                    </p>
                    <p className="mt-1 text-sm text-fg-faint">{x.place[locale]}</p>
                  </div>
                  <p className="text-fg/90 leading-relaxed">{x.summary[locale]}</p>
                  <ul className="flex flex-col gap-1.5 text-[0.9rem] leading-relaxed text-fg-muted short:text-[0.85rem]">
                    {x.bullets[locale].map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-amber" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                    {x.tags.map((t) => (
                      <span key={t.en} className="chip text-xs text-fg-muted">{t[locale]}</span>
                    ))}
                  </div>
                  {x.note ? <p className="text-xs text-fg-faint">{x.note[locale]}</p> : null}
                  {project ? (
                    <a href={`/${locale}/work/${project.slug}`} className="group/l mt-1 inline-flex items-center gap-2 self-start font-medium text-fg" data-cursor={dict.work.view} data-transition-label={project.name}>
                      <span className="link-underline">{dict.experience.caseStudy}: {project.name}</span>
                      <Icon name="arrow" size={16} className="transition-transform group-hover/l:translate-x-1 rtl:group-hover/l:-translate-x-1" />
                    </a>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>

        {/* year ruler + progress (desktop) */}
        <div className="container-x mt-8 hidden short:mt-5 pin:block" aria-hidden="true">
          <div className="relative h-10">
            <span className="absolute inset-x-0 top-0 h-px bg-[var(--line-strong)]" />
            <span ref={bar} className="absolute inset-x-0 top-0 h-px origin-left bg-amber rtl:origin-right" style={{ transform: "scaleX(0)" }} />
            <div className="flex justify-between pt-3">
              {[...YEARS].reverse().map((y) => (
                <span key={y} className="font-mono text-xs text-fg-faint">{y}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
