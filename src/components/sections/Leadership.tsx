import SectionHeader from "./SectionHeader";
import { leadership } from "@/content/leadership";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { formatRange } from "@/i18n/format";

/**
 * Sheets that stack as you scroll (CSS sticky): each role lands on top of the
 * previous one, like layers piling up.
 */
export default function Leadership({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="leadership" aria-labelledby="leadership-title" className="relative bg-ink-2 py-[var(--spacing-section)]">
      <div className="container-x">
        <SectionHeader id="leadership-title" index={dict.leadership.index} label={dict.leadership.label} title={dict.leadership.title} />
        <ol className="relative mt-16 flex flex-col gap-6">
          {leadership.map((l, i) => (
            <li
              key={l.id}
              className="sticky rounded-[var(--radius-card)] border border-[var(--line)] bg-ink-3 shadow-[0_-30px_60px_-20px_rgb(0_0_0/0.6)]"
              style={{ top: `calc(6.5rem + ${i * 1.4}rem)` }}
            >
              <div className="grid gap-8 p-7 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-12 md:p-10">
                <span className="font-display text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-none text-transparent" style={{ WebkitTextStroke: "1px rgb(255 106 31 / 0.7)" }} dir="ltr" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="label text-amber">{formatRange(l.start, l.end, locale)}</span>
                    {l.status ? <span className="chip text-xs text-fg-muted">{l.status[locale]}</span> : null}
                  </div>
                  <h3 className="text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-tight">{l.role[locale]}</h3>
                  <p className="text-lg text-fg-muted">
                    <bdi>{l.org}</bdi>
                  </p>
                  {l.previous ? (
                    <p className="text-sm text-fg-faint">
                      {dict.leadership.previously}: {l.previous.role[locale]} ({formatRange(l.previous.start, l.previous.end, locale)})
                    </p>
                  ) : null}
                  <ul className="mt-2 flex max-w-2xl flex-col gap-2 text-fg/90">
                    {l.bullets[locale].map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-[0.75em] h-px w-3 shrink-0 bg-amber" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                {l.metrics ? (
                  <dl className="flex gap-8 md:flex-col md:gap-6 md:text-end">
                    {l.metrics.map((m) => (
                      <div key={m.label.en} className="flex flex-col-reverse">
                        <dt className="mt-1 text-sm text-fg-muted">{m.label[locale]}</dt>
                        <dd className="font-display text-[clamp(2.4rem,4vw,3.6rem)] font-semibold leading-none tabular">
                          <bdi data-count={m.value} data-suffix={m.suffix ?? ""}>
                            {m.value}
                            {m.suffix}
                          </bdi>
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
