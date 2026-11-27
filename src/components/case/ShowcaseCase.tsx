import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { formatRange } from "@/i18n/format";
import { showcase, sites, stackMatrix } from "@/content/showcase";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { Lines, Words } from "@/components/motion/Split";
import Phone from "@/components/ui/Phone";
import BrowserStack from "@/components/ui/BrowserStack";
import { Icon } from "@/components/ui/Icon";

/** Case study for the grouped freelance web projects: one entry, three real sites. */
export default function ShowcaseCase({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const cs = dict.caseStudy;
  const sc = dict.showcase;
  const next = projects[0];

  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: showcase.name[locale],
    description: showcase.summary[locale],
    author: { "@type": "Person", name: profile.fullName[locale] },
    inLanguage: locale,
    hasPart: sites.map((s) => ({ "@type": "WebSite", name: s.name[locale], url: s.url, description: s.summary[locale], keywords: s.stack.join(", ") })),
  };

  return (
    <article className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* ── hero ── */}
      <header className="relative overflow-hidden pb-24 pt-32 grain md:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute -top-1/3 end-[-10%] size-[70rem] rounded-full opacity-40 blur-3xl" style={{ background: `radial-gradient(circle, ${showcase.accent}55, transparent 60%)` }} />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "linear-gradient(to bottom, #000, transparent 85%)",
              WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 85%)",
            }}
          />
        </div>

        <div className="container-x grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex min-w-0 flex-col gap-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-sm text-fg-muted">
                <li>
                  <a href={`/${locale}`} className="link-underline hover:text-fg" data-transition-label={dict.nav.home}>{dict.nav.home}</a>
                </li>
                <li aria-hidden="true"><Icon name="chevron" size={14} /></li>
                <li>
                  <a href={`/${locale}#work`} className="link-underline hover:text-fg" data-transition-label={dict.nav.work}>{dict.nav.work}</a>
                </li>
                <li aria-hidden="true"><Icon name="chevron" size={14} /></li>
                <li aria-current="page" className="text-fg">{showcase.name[locale]}</li>
              </ol>
            </nav>
            <div className="flex items-center gap-4">
              <span className="grid size-16 shrink-0 place-items-center rounded-[1.2rem] bg-ink-3 text-amber ring-1 ring-white/10">
                <Icon name="browser" size={28} />
              </span>
              <p className="label text-fg-muted">{showcase.kind[locale]}</p>
            </div>
            <h1 className="font-display text-[clamp(3rem,7.4vw,7rem)] font-semibold leading-[0.92] tracking-[-0.045em] rtl:leading-[1.12] rtl:tracking-normal">
              <Words text={showcase.name[locale]} />
            </h1>
            <p className="max-w-xl text-[clamp(1.2rem,1.8vw,1.6rem)] leading-snug text-fg/90" data-reveal="up">{showcase.tagline[locale]}</p>
            <div className="flex flex-wrap gap-3" data-reveal="up" data-delay="0.1">
              <a href="#sites" className="btn btn-primary" data-magnetic>
                {sc.explore}
                <Icon name="arrowDown" size={18} />
              </a>
              {sites.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <span className="size-2 rounded-full" style={{ background: s.accent }} />
                  {s.name[locale]}
                  <Icon name="arrowUpRight" size={16} />
                  <span className="sr-only">({dict.a11y.external})</span>
                </a>
              ))}
            </div>
          </div>

          <div className="min-w-0" data-reveal="fade">
            <BrowserStack locale={locale} visitLabel={sc.visit} externalLabel={dict.a11y.external} priority sizes="(min-width: 1024px) 44rem, 92vw" />
          </div>
        </div>

        {/* meta strip */}
        <div className="container-x mt-20">
          <dl className="grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-6 md:grid-cols-4" data-reveal="up">
            <div>
              <dt className="label text-fg-faint">{cs.timeline}</dt>
              <dd className="mt-2">{formatRange(showcase.start, showcase.end, locale, "long")}</dd>
            </div>
            <div>
              <dt className="label text-fg-faint">{cs.role}</dt>
              <dd className="mt-2">{showcase.role[locale]}</dd>
            </div>
            <div>
              <dt className="label text-fg-faint">{cs.type}</dt>
              <dd className="mt-2">{sc.count}</dd>
            </div>
            <div>
              <dt className="label text-fg-faint">{cs.stack}</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5" dir="ltr">
                {["React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "Supabase"].map((t) => (
                  <span key={t} className="chip text-xs text-fg-muted">{t}</span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* ── overview ── */}
      <section className="on-paper relative z-10 rounded-t-[2.5rem] py-[var(--spacing-section)] md:rounded-t-[4rem]" aria-labelledby="cs-overview">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Lines as="h2" id="cs-overview" lines={[cs.overview]} className="section-title text-[clamp(2.4rem,5vw,4.6rem)]" />
          </div>
          <div className="flex flex-col gap-10 lg:col-span-8">
            <p className="text-[clamp(1.25rem,2vw,1.75rem)] font-medium leading-snug" data-reveal="up">{showcase.summary[locale]}</p>
            <div className="grid gap-10 md:grid-cols-2">
              <div className="flex flex-col gap-3" data-reveal="up">
                <h3 className="label text-on-paper-muted">{cs.context}</h3>
                <p className="leading-relaxed text-on-paper-muted">{sc.why}</p>
              </div>
              <div className="flex flex-col gap-3" data-reveal="up" data-delay="0.08">
                <h3 className="label text-on-paper-muted">{sc.inside}</h3>
                <ul className="flex flex-col gap-2.5">
                  {sites.map((s) => (
                    <li key={s.id} className="flex gap-3 leading-relaxed">
                      <span className="mt-[0.75em] h-px w-3 shrink-0 bg-amber" />
                      <span>
                        <strong className="font-semibold">{s.name[locale]}</strong> — {s.kind[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── the three sites ── */}
      <section id="sites" className="relative bg-ink py-[var(--spacing-section)]" aria-labelledby="cs-sites">
        <div className="container-x flex flex-col gap-24 md:gap-32">
          <Lines as="h2" id="cs-sites" lines={[sc.sitesTitle]} className="section-title text-[clamp(2.4rem,5vw,4.6rem)]" />
          {sites.map((s, i) => (
            <div key={s.id} id={s.id} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-16" aria-labelledby={`site-${s.id}`}>
              {/* visual: one link to the live site */}
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block pb-[12%] pe-[10%] ${i % 2 ? "lg:order-2" : ""}`}
                data-cursor={sc.visit}
                aria-label={`${sc.visit}: ${s.name[locale]} — ${s.host} (${dict.a11y.external})`}
                data-reveal="up"
              >
                <span className="pointer-events-none absolute inset-[8%] -z-10 rounded-full opacity-40 blur-3xl" style={{ background: `radial-gradient(circle, ${s.accent}66, transparent 65%)` }} />
                <span className="block overflow-hidden rounded-[1rem] bg-[#161513] shadow-[var(--shadow-lift)] ring-1 ring-white/10 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5">
                  <span className="flex h-8 items-center gap-1.5 border-b border-white/[0.06] bg-[#1d1c19] px-3" dir="ltr">
                    <span className="size-2 rounded-full bg-[#ff5f57]/80" />
                    <span className="size-2 rounded-full bg-[#febc2e]/80" />
                    <span className="size-2 rounded-full bg-[#28c840]/80" />
                    <span className="mx-auto truncate rounded-md bg-white/[0.06] px-3 py-0.5 font-mono text-[10px] text-fg-muted">{s.host}</span>
                  </span>
                  <Image src={s.shot.src} alt="" width={s.shot.w} height={s.shot.h} sizes="(min-width: 1024px) 40rem, 92vw" quality={85} className="block aspect-[16/10] w-full object-cover object-top" />
                </span>
                <span className="absolute bottom-0 end-0 w-[26%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-3" aria-hidden="true">
                  <Phone>
                    <Image src={s.mobile.src} alt="" width={s.mobile.w} height={s.mobile.h} sizes="12rem" className="size-full object-cover object-top" />
                  </Phone>
                </span>
              </a>

              <div className="flex min-w-0 flex-col gap-6" data-reveal="up" data-delay="0.08">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-fg-faint">
                  <span className="font-mono text-amber" dir="ltr">{String(i + 1).padStart(2, "0")} / {String(sites.length).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-[var(--line-strong)]" />
                  <span>{s.kind[locale]}</span>
                </div>
                <h3 id={`site-${s.id}`} className="font-display text-[clamp(2.2rem,4.4vw,4rem)] font-semibold leading-none tracking-[-0.03em] rtl:leading-[1.2] rtl:tracking-normal">
                  {s.name[locale]}
                </h3>
                <p className="text-lg leading-relaxed text-fg/90">{s.summary[locale]}</p>
                <ul className="flex flex-col gap-2 text-[0.95rem] leading-relaxed text-fg-muted">
                  {s.features[locale].map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-[0.75em] h-px w-3 shrink-0 bg-amber" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-[var(--line)] pt-5 text-sm">
                  <dt className="label pt-1 text-fg-faint">{cs.timeline}</dt>
                  <dd>{formatRange(s.start, s.end, locale, "long")}</dd>
                  <dt className="label pt-1 text-fg-faint">{sc.languages}</dt>
                  <dd>{s.languages[locale]}</dd>
                  <dt className="label pt-1 text-fg-faint">{cs.stack}</dt>
                  <dd className="flex flex-wrap gap-1.5" dir="ltr">
                    {s.stack.map((t) => (
                      <span key={t} className="chip text-xs text-fg-muted">{t}</span>
                    ))}
                  </dd>
                </dl>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost self-start" data-magnetic>
                  {sc.live}
                  <span className="font-mono text-xs text-fg-faint" dir="ltr">{s.host}</span>
                  <Icon name="arrowUpRight" size={16} />
                  <span className="sr-only">({dict.a11y.external})</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── stack matrix: not one template, not one stack ── */}
      <section className="relative bg-ink-2 py-[var(--spacing-section)]" aria-labelledby="cs-stacks">
        <div className="container-x flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <Lines as="h2" id="cs-stacks" lines={[sc.matrixTitle]} className="section-title text-[clamp(2.2rem,4.6vw,4.2rem)]" />
            <p className="max-w-2xl text-fg-muted" data-reveal="fade">{sc.matrixBody}</p>
          </div>
          <div className="overflow-x-auto rounded-[var(--radius-card)] border border-[var(--line)]" data-reveal="up" data-lenis-prevent-horizontal>
            <table className="w-full min-w-[34rem] border-collapse text-sm">
              <caption className="sr-only">{sc.matrixTitle}</caption>
              <thead>
                <tr className="border-b border-[var(--line)] bg-ink-3">
                  <th scope="col" className="px-5 py-4 text-start font-medium text-fg-faint">{cs.stack}</th>
                  {sites.map((s) => (
                    <th key={s.id} scope="col" className="px-5 py-4 text-center font-semibold">
                      <span className="inline-flex items-center gap-2">
                        <span className="size-2 rounded-full" style={{ background: s.accent }} />
                        {s.name[locale]}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stackMatrix.map(([tech, used]) => (
                  <tr key={tech} className="border-b border-[var(--line)] last:border-0 hover:bg-white/[0.02]">
                    <th scope="row" className="px-5 py-3 text-start font-normal">
                      <bdi>{tech}</bdi>
                    </th>
                    {sites.map((s) => (
                      <td key={s.id} className="px-5 py-3 text-center">
                        {used.includes(s.id) ? (
                          <>
                            <span className="inline-block size-2.5 rounded-full bg-amber" aria-hidden="true" />
                            <span className="sr-only">{sc.used}</span>
                          </>
                        ) : (
                          <>
                            <span className="inline-block h-px w-3 bg-[var(--line-strong)] align-middle" aria-hidden="true" />
                            <span className="sr-only">{sc.notUsed}</span>
                          </>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── next ── */}
      <section className="relative overflow-hidden bg-ink" aria-label={cs.next}>
        <a href={`/${locale}/work/${next.slug}`} className="group container-x flex flex-col gap-6 py-24 md:py-32" data-cursor={dict.work.view} data-transition-label={next.name}>
          <span className="label flex items-center gap-3 text-fg-muted">
            {cs.next}
            <Icon name="arrow" size={16} className="text-amber transition-transform duration-500 group-hover:translate-x-2 rtl:group-hover:-translate-x-2" />
          </span>
          <span className="flex items-center gap-6">
            <span className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-[1.4rem] bg-ink-3 ring-1 ring-white/10 md:size-28">
              <Image src={next.icon.src} alt="" width={next.icon.w} height={next.icon.h} sizes="7rem" className="size-full object-cover" />
            </span>
            <span className="font-display text-[clamp(2.6rem,8vw,7.5rem)] font-semibold leading-none tracking-[-0.04em] transition-colors duration-500 group-hover:text-amber rtl:tracking-normal">
              <bdi>{next.name}</bdi>
            </span>
          </span>
          <span className="max-w-xl text-fg-muted">{next.tagline[locale]}</span>
        </a>
      </section>
    </article>
  );
}
