import SectionHeader from "./SectionHeader";
import DegreeProgress from "@/components/ui/DegreeProgress";
import { education } from "@/content/education";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { formatRange } from "@/i18n/format";

export default function Education({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="education" aria-labelledby="education-title" className="relative bg-ink py-[var(--spacing-section)]">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeader id="education-title" index={dict.education.index} label={dict.education.label} title={dict.education.title} />
          </div>
        </div>
        <ol className="flex flex-col gap-6 lg:col-span-8">
          {education.map((e, i) => (
            <li key={e.id} className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--line)] bg-ink-2 p-7 md:p-10" data-reveal="up" data-delay={String(i * 0.08)}>
              <div className="pointer-events-none absolute -end-20 -top-20 size-64 rounded-full border border-[var(--line)]" aria-hidden="true" />
              <div className="pointer-events-none absolute -end-10 -top-10 size-40 rounded-full border border-[var(--line)]" aria-hidden="true" />
              <div className="relative flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="label text-amber">
                    {formatRange(e.start, e.end, locale)}
                    {e.expected ? ` · ${dict.education.expected}` : ""}
                  </span>
                  <span className="chip text-xs text-fg-muted">{e.status[locale]}</span>
                </div>
                <div>
                  <h3 className="text-[clamp(1.5rem,2.6vw,2.3rem)] font-semibold leading-tight">{e.school[locale]}</h3>
                  <p className="mt-2 max-w-2xl text-fg-muted">{e.degree[locale]}</p>
                </div>
                <DegreeProgress start={e.start} end={e.end} label={dict.education.progress} locale={locale} />
                <div className="flex flex-col gap-3">
                  <p className="label text-fg-faint">{e.listTitle[locale]}</p>
                  <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {e.list.map((c) => (
                      <li key={c.en} className="flex items-start gap-3 text-fg/90">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-amber" />
                        {c[locale]}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
