import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LOCALES, hasLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { formatRange } from "@/i18n/format";
import { getProject, projects, type ProjectLink } from "@/content/projects";
import { showcase } from "@/content/showcase";
import ShowcaseCase from "@/components/case/ShowcaseCase";
import { profile } from "@/content/profile";
import { Lines, Words } from "@/components/motion/Split";
import Phone from "@/components/ui/Phone";
import LayerStack from "@/components/ui/LayerStack";
import { Brand, Icon } from "@/components/ui/Icon";
import ScreensGallery from "@/components/case/ScreensGallery";
import WeatherDemo from "@/components/case/demos/WeatherDemo";
import CliDemo from "@/components/case/demos/CliDemo";
import ScannerDemo from "@/components/case/demos/ScannerDemo";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => [showcase.slug, ...projects.map((p) => p.slug)].map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) return {};
  const alternates = {
    canonical: `/${locale}/work/${slug}`,
    languages: { en: `/en/work/${slug}`, ar: `/ar/work/${slug}`, "x-default": `/en/work/${slug}` },
  };
  if (slug === showcase.slug) {
    const title = `${showcase.name[locale]} — ${showcase.kind[locale]}`;
    return {
      title: showcase.name[locale],
      description: showcase.tagline[locale],
      alternates,
      openGraph: { type: "article", title, description: showcase.tagline[locale], url: `/${locale}/work/${slug}`, locale: locale === "ar" ? "ar_EG" : "en_US", images: [{ url: `/og/${slug}-${locale}.png`, width: 1200, height: 630, alt: title }] },
      twitter: { card: "summary_large_image", title, description: showcase.tagline[locale], images: [`/og/${slug}-${locale}.png`] },
    };
  }
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.name} — ${p.kind[locale]}`;
  return {
    title: p.name,
    description: p.tagline[locale] + " " + p.summary[locale].split(". ")[0] + ".",
    alternates,
    openGraph: {
      type: "article",
      title,
      description: p.tagline[locale],
      url: `/${locale}/work/${slug}`,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [{ url: `/og/${slug}-${locale}.png`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: p.tagline[locale], images: [`/og/${slug}-${locale}.png`] },
  };
}

function LinkButton({ link, locale, primary }: { link: ProjectLink; locale: Locale; primary?: boolean }) {
  const icon =
    link.kind === "github" ? <Brand name="github" size={18} /> : link.kind === "pubdev" ? <Brand name="dart" size={18} /> : link.kind === "file" ? <Brand name="googledrive" size={18} /> : <Icon name="arrowUpRight" size={18} />;
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={`btn ${primary ? "btn-primary" : "btn-ghost"}`} data-magnetic>
      {icon}
      {link.label[locale]}
    </a>
  );
}

export default async function CaseStudy({ params }: PageProps<"/[locale]/work/[slug]">) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  if (slug === showcase.slug) return <ShowcaseCase locale={locale} dict={getDictionary(locale)} />;
  const p = getProject(slug);
  if (!p) notFound();
  const dict = getDictionary(locale);
  const cs = dict.caseStudy;
  const idx = projects.findIndex((x) => x.slug === slug);
  // the work order is: showcase, then the apps; after the last app comes the showcase again
  const nextApp = idx < projects.length - 1 ? projects[idx + 1] : null;
  const next = nextApp
    ? { href: `/${locale}/work/${nextApp.slug}`, name: nextApp.name, tagline: nextApp.tagline[locale], icon: nextApp.icon }
    : { href: `/${locale}/work/${showcase.slug}`, name: showcase.name[locale], tagline: showcase.tagline[locale], icon: null };
  const hero = p.shots.slice(0, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.name,
    description: p.summary[locale],
    author: { "@type": "Person", name: profile.fullName[locale] },
    dateCreated: p.start,
    inLanguage: locale,
    keywords: p.stack.join(", "),
  };

  return (
    <article className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />

      {/* ── hero ── */}
      <header className="relative overflow-hidden pb-24 pt-32 grain md:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute -top-1/3 end-[-10%] size-[70rem] rounded-full opacity-40 blur-3xl" style={{ background: `radial-gradient(circle, ${p.accent}66, transparent 60%)` }} />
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

        <div className="container-x grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-8">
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
                <li aria-current="page" className="text-fg"><bdi>{p.name}</bdi></li>
              </ol>
            </nav>
            <div className="flex items-center gap-4">
              <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-[1.2rem] bg-ink-3 ring-1 ring-white/10">
                <Image src={p.icon.src} alt="" width={p.icon.w} height={p.icon.h} sizes="4rem" className={p.icon.wide ? "h-full w-auto max-w-none" : "size-full object-cover"} />
              </span>
              <p className="label text-fg-muted">{p.kind[locale]}</p>
            </div>
            <h1 className="font-display text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.045em] rtl:leading-[1.05] rtl:tracking-[-0.02em]">
              <Words text={p.name} />
            </h1>
            <p className="max-w-xl text-[clamp(1.2rem,1.8vw,1.6rem)] leading-snug text-fg/90" data-reveal="up">{p.tagline[locale]}</p>
            <div className="flex flex-wrap gap-3" data-reveal="up" data-delay="0.1">
              {p.links.map((l, i) => (
                <LinkButton key={l.href} link={l} locale={locale} primary={i === 0} />
              ))}
            </div>
          </div>

          <div className="relative mx-auto flex h-[min(34rem,70svh)] w-full max-w-[30rem] items-center justify-center" aria-hidden="true">
            {hero.map((s, i) => {
              const pos = hero.length === 1 ? [0] : hero.length === 2 ? [-1, 1] : [-1, 0, 1];
              const o = pos[i];
              return (
                <div
                  key={s.src}
                  className="absolute w-[46%]"
                  style={{ transform: `translateX(${o * 62}%) translateY(${Math.abs(o) * 8}%) rotate(${o * 7}deg)`, zIndex: 3 - Math.abs(o) }}
                  data-reveal="up"
                  data-delay={String(0.15 + i * 0.1)}
                >
                  <div data-speed={String(0.12 + Math.abs(o) * 0.1)}>
                    <Phone glow={o === 0 || hero.length < 3 ? p.accent : undefined}>
                      <Image src={s.src} alt="" width={s.w} height={s.h} sizes="16rem" priority={i === 0} className="size-full object-cover object-top" />
                    </Phone>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* meta strip */}
        <div className="container-x mt-20">
          <dl className="grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-6 md:grid-cols-4" data-reveal="up">
            <div>
              <dt className="label text-fg-faint">{cs.timeline}</dt>
              <dd className="mt-2">{formatRange(p.start, p.end, locale, "long")}</dd>
            </div>
            <div>
              <dt className="label text-fg-faint">{cs.role}</dt>
              <dd className="mt-2">{p.role[locale]}</dd>
            </div>
            <div>
              <dt className="label text-fg-faint">{cs.type}</dt>
              <dd className="mt-2">{p.kind[locale]}</dd>
            </div>
            <div>
              <dt className="label text-fg-faint">{cs.stack}</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5" dir="ltr">
                {p.stack.slice(0, 6).map((s) => (
                  <span key={s} className="chip text-xs text-fg-muted">{s}</span>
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
            <p className="text-[clamp(1.25rem,2vw,1.75rem)] font-medium leading-snug" data-reveal="up">{p.summary[locale]}</p>
            <div className="grid gap-10 md:grid-cols-2">
              <div className="flex flex-col gap-3" data-reveal="up">
                <h3 className="label text-on-paper-muted">{cs.context}</h3>
                <p className="leading-relaxed text-on-paper-muted">{p.context[locale]}</p>
              </div>
              <div className="flex flex-col gap-3" data-reveal="up" data-delay="0.08">
                <h3 className="label text-on-paper-muted">{cs.responsibilities}</h3>
                <ul className="flex flex-col gap-2.5">
                  {p.responsibilities[locale].map((r) => (
                    <li key={r} className="flex gap-3 leading-relaxed">
                      <span className="mt-[0.75em] h-px w-3 shrink-0 bg-amber" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* features */}
        <div className="container-x mt-24">
          <h2 className="label mb-8 flex items-center gap-3 text-on-paper-muted">
            <span className="h-px w-8 bg-current opacity-40" />
            {cs.features}
          </h2>
          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--line-paper)] bg-[var(--line-paper)] sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, i) => (
              <li key={f.title.en} className="group flex flex-col gap-3 bg-paper p-7 transition-colors duration-500 hover:bg-paper-2" data-reveal="fade" data-delay={String(i * 0.05)}>
                <span className="font-mono text-xs text-amber" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-semibold">{f.title[locale]}</h3>
                <p className="leading-relaxed text-on-paper-muted">{f.body[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── architecture ── */}
      {p.layers.length ? (
        <section className="relative bg-ink py-[var(--spacing-section)]" aria-labelledby="cs-arch">
          <div className="container-x flex flex-col gap-14">
            <div className="flex flex-col gap-4">
              <Lines as="h2" id="cs-arch" lines={[cs.architecture]} className="section-title text-[clamp(2.4rem,5vw,4.6rem)]" />
              <p className="text-fg-muted" data-reveal="fade">{cs.architectureNote}</p>
            </div>
            <LayerStack tone="ink" layers={p.layers.map((l, i) => ({ key: `${i}`, title: l.name[locale], items: l.items }))} />
          </div>
        </section>
      ) : null}

      {/* ── live demo ── */}
      {p.demo ? (
        <section className="relative bg-ink-2 py-[var(--spacing-section)]" aria-labelledby="cs-demo">
          <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="flex flex-col gap-4">
              <p className="label text-amber">{cs.demo}</p>
              <h2 id="cs-demo" className="section-title text-[clamp(2rem,4vw,3.6rem)]">
                {dict.demos[p.demo].title}
              </h2>
              <p className="max-w-md text-fg-muted">{dict.demos[p.demo].body}</p>
            </div>
            <div data-reveal="up">
              {p.demo === "weather" ? <WeatherDemo labels={dict.demos.weather} locale={locale} /> : null}
              {p.demo === "cli" ? <CliDemo labels={dict.demos.cli} /> : null}
              {p.demo === "scanner" ? <ScannerDemo labels={dict.demos.scanner} /> : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* ── challenges ── */}
      {p.challenges.length ? (
        <section className="relative bg-ink py-[var(--spacing-section)]" aria-labelledby="cs-challenges">
          <div className="container-x flex flex-col gap-14">
            <Lines as="h2" id="cs-challenges" lines={[cs.challenges]} className="section-title text-[clamp(2.4rem,5vw,4.6rem)]" />
            <ol className="flex flex-col">
              {p.challenges.map((c, i) => (
                <li key={i} className="grid gap-6 border-t border-[var(--line)] py-10 md:grid-cols-[auto_1fr_1fr] md:gap-12" data-reveal="up">
                  <span className="font-mono text-sm text-amber" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex flex-col gap-2">
                    <p className="label text-fg-faint">{cs.problem}</p>
                    <p className="text-lg leading-relaxed text-fg/90">{c.problem[locale]}</p>
                  </div>
                  <div className="flex flex-col gap-2 border-s border-amber/40 ps-6">
                    <p className="label text-amber">{cs.solution}</p>
                    <p className="text-lg leading-relaxed text-fg">{c.solution[locale]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* ── screens ── */}
      <section className="relative overflow-hidden bg-ink-2 py-[var(--spacing-section)]" aria-labelledby="cs-screens">
        <div className="container-x flex flex-col gap-12">
          <Lines as="h2" id="cs-screens" lines={[cs.gallery]} className="section-title text-[clamp(2.4rem,5vw,4.6rem)]" />
          <ScreensGallery shots={p.shots} name={p.name} locale={locale} labels={dict.lightbox} accent={p.accent} />
          {p.notes?.length ? (
            <ul className="flex flex-col gap-2 text-sm text-fg-faint">
              {p.notes.map((n) => (
                <li key={n.en} className="flex gap-2">
                  <Icon name="shield" size={16} className="mt-0.5 shrink-0" />
                  {n[locale]}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {/* ── results ── */}
      <section className="on-paper relative py-[var(--spacing-section)]" aria-labelledby="cs-results">
        <div className="container-x flex flex-col gap-12">
          <Lines as="h2" id="cs-results" lines={[cs.outcomes]} className="section-title text-[clamp(2.4rem,5vw,4.6rem)]" />
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--line-paper)] bg-[var(--line-paper)] lg:grid-cols-4">
            {p.outcomes.map((o) => (
              <div key={o.label.en} className="flex flex-col-reverse gap-3 bg-paper p-7" data-reveal="fade">
                <dt className="text-on-paper-muted">{o.label[locale]}</dt>
                <dd className="font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-none tracking-tight">
                  <bdi>{o.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                {l.label[locale]}
                <Icon name="arrowUpRight" size={16} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── next ── */}
      <section className="relative overflow-hidden bg-ink" aria-label={cs.next}>
        <a href={next.href} className="group container-x flex flex-col gap-6 py-24 md:py-32" data-cursor={dict.work.view} data-transition-label={next.name}>
          <span className="label flex items-center gap-3 text-fg-muted">
            {cs.next}
            <Icon name="arrow" size={16} className="text-amber transition-transform duration-500 group-hover:translate-x-2 rtl:group-hover:-translate-x-2" />
          </span>
          <span className="flex items-center gap-6">
            <span className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-[1.4rem] bg-ink-3 text-amber ring-1 ring-white/10 md:size-28">
              {next.icon ? (
                <Image src={next.icon.src} alt="" width={next.icon.w} height={next.icon.h} sizes="7rem" className={next.icon.wide ? "h-full w-auto max-w-none" : "size-full object-cover"} />
              ) : (
                <Icon name="browser" size={40} />
              )}
            </span>
            <span className="font-display text-[clamp(2.6rem,8vw,7.5rem)] font-semibold leading-none tracking-[-0.04em] transition-colors duration-500 group-hover:text-amber rtl:tracking-normal">
              <bdi>{next.name}</bdi>
            </span>
          </span>
          <span className="max-w-xl text-fg-muted">{next.tagline}</span>
        </a>
      </section>
    </article>
  );
}
