"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import { Brand } from "@/components/ui/Icon";
import { evidence, skillGroups, type EvidenceId, type Skill } from "@/content/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

const KIND_ORDER = ["project", "role", "learning"] as const;

/**
 * Evidence map: pick a skill and the projects/roles that prove it light up,
 * joined by drawn connectors. Works with hover, keyboard focus and tap.
 */
export default function Skills({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [skill, setSkill] = useState<Skill | null>(null);
  const [node, setNode] = useState<EvidenceId | null>(null);
  const [paths, setPaths] = useState<string[]>([]);

  const lit = useMemo(() => new Set<EvidenceId>(skill?.evidence ?? []), [skill]);
  const skillKey = (s: Skill) => s.name;
  const chipsForNode = useMemo(() => {
    if (!node) return new Set<string>();
    return new Set(skillGroups.flatMap((g) => g.skills.filter((s) => s.evidence.includes(node)).map(skillKey)));
  }, [node]);

  const draw = useCallback(() => {
    const box = root.current?.getBoundingClientRect();
    if (!box || !skill || window.innerWidth < 1024) return setPaths([]);
    const chip = root.current!.querySelector<HTMLElement>(`[data-skill="${CSS.escape(skill.name)}"]`);
    if (!chip) return setPaths([]);
    const rtl = document.documentElement.dir === "rtl";
    const c = chip.getBoundingClientRect();
    const x1 = (rtl ? c.left : c.right) - box.left;
    const y1 = c.top + c.height / 2 - box.top;
    const out: string[] = [];
    skill.evidence.forEach((id) => {
      const n = root.current!.querySelector<HTMLElement>(`[data-node="${id}"]`);
      if (!n) return;
      const r = n.getBoundingClientRect();
      const x2 = (rtl ? r.right : r.left) - box.left;
      const y2 = r.top + r.height / 2 - box.top;
      const mx = (x1 + x2) / 2;
      out.push(`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`);
    });
    setPaths(out);
  }, [skill]);

  useLayoutEffect(() => {
    draw();
  }, [draw]);

  useEffect(() => {
    const on = () => draw();
    window.addEventListener("resize", on);
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("resize", on);
      window.removeEventListener("scroll", on);
    };
  }, [draw]);

  // animate connectors drawing on
  useEffect(() => {
    svg.current?.querySelectorAll("path").forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.getBoundingClientRect();
      p.style.transition = "stroke-dashoffset .7s cubic-bezier(.16,1,.3,1)";
      p.style.strokeDashoffset = "0";
    });
  }, [paths]);

  const status = skill
    ? skill.evidence.length
      ? `${skill.label?.[locale] ?? skill.name} — ${dict.skills.evidence}: ${skill.evidence.map((e) => evidence[e].label[locale]).join(locale === "ar" ? "، " : ", ")}`
      : `${skill.label?.[locale] ?? skill.name} — ${dict.skills.none}`
    : "";

  return (
    <section id="skills" aria-labelledby="skills-title" className="on-paper relative z-10 -mt-10 rounded-t-[2.5rem] py-[var(--spacing-section)] md:rounded-t-[4rem]">
      <div className="container-x">
        <SectionHeader id="skills-title" index={dict.skills.index} label={dict.skills.label} title={dict.skills.title} intro={dict.skills.intro} />

        <div ref={root} className="relative mt-16 grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-24" onMouseLeave={() => setSkill(null)}>
          <svg ref={svg} className="pointer-events-none absolute inset-0 z-0 hidden size-full overflow-visible lg:block" aria-hidden="true">
            {paths.map((d, i) => (
              <path key={`${skill?.name}-${i}`} d={d} fill="none" stroke="var(--color-amber)" strokeWidth="1.2" strokeOpacity="0.8" />
            ))}
          </svg>

          <div className="relative z-10 flex flex-col gap-10">
            {skillGroups.map((g, gi) => (
              <div key={g.id} className="flex flex-col gap-4" data-reveal="up" data-delay={String(gi * 0.05)}>
                <h3 className="label flex items-center gap-3 text-on-paper-muted">
                  <span className="font-mono text-amber" dir="ltr">{String(gi + 1).padStart(2, "0")}</span>
                  {g.title[locale]}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => {
                    const on = skill?.name === s.name;
                    const related = chipsForNode.has(s.name);
                    const dim = (skill && !on) || (node && !related);
                    return (
                      <li key={s.name}>
                        <button
                          type="button"
                          data-skill={s.name}
                          aria-pressed={on}
                          onMouseEnter={() => setSkill(s)}
                          onFocus={() => setSkill(s)}
                          onClick={() => setSkill((cur) => (cur?.name === s.name ? null : s))}
                          className={[
                            "flex items-center gap-2 rounded-full border px-4 py-2 text-[0.95rem] font-medium transition-all duration-300",
                            on || related ? "border-on-paper bg-on-paper text-paper" : "border-[var(--line-strong)] bg-paper",
                            dim ? "opacity-35" : "",
                            s.evidence.length === 0 ? "border-dashed" : "",
                          ].join(" ")}
                        >
                          {s.brand ? <Brand name={s.brand} size={15} colored={!(on || related)} /> : null}
                          <span>{s.label?.[locale] ?? s.name}</span>
                          {s.evidence.length ? <span className={`font-mono text-[10px] ${on || related ? "text-amber" : "opacity-50"}`} dir="ltr">{s.evidence.length}</span> : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {/* small screens: the answer sits right under the group */}
                {skill && g.skills.some((s) => s.name === skill.name) ? (
                  <p className="text-sm text-on-paper-muted lg:hidden" aria-hidden="true">
                    <span className="font-semibold text-on-paper">{dict.skills.evidence}: </span>
                    {skill.evidence.length ? skill.evidence.map((e) => evidence[e].label[locale]).join(" · ") : dict.skills.none}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <aside className="relative z-10 hidden lg:block" aria-label={dict.skills.evidence}>
            <div className="sticky top-28 flex flex-col gap-8">
              {KIND_ORDER.map((kind) => (
                <div key={kind} className="flex flex-col gap-2">
                  <p className="label text-on-paper-muted">{dict.skills.kinds[kind]}</p>
                  <ul className="flex flex-col gap-1.5">
                    {(Object.keys(evidence) as EvidenceId[])
                      .filter((id) => evidence[id].kind === kind)
                      .map((id) => {
                        const on = lit.has(id) || node === id;
                        const dim = (skill && !lit.has(id)) || (node && node !== id);
                        const href = evidence[id].href;
                        const inner = (
                          <>
                            <span className={`size-2 shrink-0 rounded-full border transition-colors ${on ? "border-amber bg-amber" : "border-on-paper/40"}`} />
                            <span>{evidence[id].label[locale]}</span>
                          </>
                        );
                        const cls = `flex items-center gap-3 rounded-full border px-3.5 py-1.5 text-sm transition-all duration-300 ${on ? "border-on-paper bg-on-paper text-paper" : "border-[var(--line)]"} ${dim ? "opacity-35" : ""}`;
                        return (
                          <li key={id} data-node={id} onMouseEnter={() => setNode(id)} onMouseLeave={() => setNode(null)} className="self-start">
                            {href ? (
                              <a href={`/${locale}/${href}`} className={cls} onFocus={() => setNode(id)} onBlur={() => setNode(null)} data-transition-label={evidence[id].label[locale]}>
                                {inner}
                              </a>
                            ) : (
                              <span className={cls}>{inner}</span>
                            )}
                          </li>
                        );
                      })}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
          <p className="sr-only" aria-live="polite">
            {status}
          </p>
        </div>
      </div>
    </section>
  );
}
