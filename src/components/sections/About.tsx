import SectionHeader from "./SectionHeader";
import LayerStack from "@/components/ui/LayerStack";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

export default function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const a = dict.about;
  return (
    <section id="about" aria-labelledby="about-title" className="on-paper relative z-10 -mt-8 rounded-t-[2.5rem] py-[var(--spacing-section)] md:rounded-t-[4rem]">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-10 lg:sticky lg:top-32">
            <SectionHeader id="about-title" index={a.index} label={a.label} title={a.title} />
            <div className="flex flex-col gap-3" data-reveal="up">
              <p className="label opacity-60">{a.languages}</p>
              <ul className="flex flex-wrap gap-2">
                {profile.languages.map((l) => (
                  <li key={l.name.en} className="chip border-[var(--line-strong)]">
                    <span className="font-semibold">{l.name[locale]}</span>
                    <span className="opacity-60">{l.level[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-16 lg:col-span-7">
          <div className="flex flex-col gap-6 text-[length:var(--text-lead)] leading-relaxed">
            {a.body.map((p, i) => (
              <p key={i} data-reveal="up" data-delay={String(i * 0.06)} className={i === 0 ? "text-[clamp(1.35rem,2.2vw,2rem)] font-medium leading-snug text-on-paper" : "text-on-paper-muted"}>
                {p}
              </p>
            ))}
          </div>

          <div data-reveal="up">
            <LayerStack tone="paper" layers={a.layers.map((l) => ({ key: l.key, title: l.title, body: l.body }))} />
          </div>

          <dl className="grid grid-cols-2 border-t border-[var(--line-paper)]">
            {a.stats.map((s, i) => {
              const num = Number(s.value.replace(/[^\d]/g, ""));
              const simple = /^\d+\+?$/.test(s.value);
              return (
                <div key={i} className="flex flex-col gap-2 border-b border-[var(--line-paper)] py-7 pe-4 odd:border-e odd:pe-6 even:ps-6" data-reveal="up" data-delay={String(i * 0.07)}>
                  <dt className="order-2 text-sm leading-snug text-on-paper-muted">{s.label}</dt>
                  <dd className="order-1 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-none tracking-tight tabular">
                    {simple ? (
                      <bdi data-count={num} data-suffix={s.value.endsWith("+") ? "+" : ""} data-count-format={s.value}>
                        {s.value}
                      </bdi>
                    ) : (
                      <bdi>{s.value}</bdi>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
