import SectionHeader from "./SectionHeader";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";
import SocialDock from "@/components/ui/SocialDock";
import LocalTime from "@/components/ui/LocalTime";
import { Icon } from "@/components/ui/Icon";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

export default function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const c = dict.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink py-[var(--spacing-section)] grain">
      {/* concentric rings: the hero disc, returning as an echo */}
      <svg className="pointer-events-none absolute -end-[20rem] -top-[20rem] size-[56rem] text-fg opacity-[0.06]" viewBox="-100 -100 200 200" aria-hidden="true">
        {[20, 36, 52, 68, 84, 99].map((r) => (
          <circle key={r} r={r} fill="none" stroke="currentColor" strokeWidth="0.3" />
        ))}
      </svg>

      <div className="container-x relative grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeader id="contact-title" index={c.index} label={c.label} title={c.title} intro={c.intro} />

          <div className="flex flex-col gap-4" data-reveal="up">
            <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-3 self-start text-[clamp(1.1rem,2.1vw,1.7rem)] font-medium text-fg">
              <Icon name="mail" size={24} className="text-amber" />
              <span className="link-underline break-all" dir="ltr">{profile.email}</span>
            </a>
            <div className="flex flex-wrap gap-3">
              <CopyEmail email={profile.email} label={c.copy} done={c.copied} />
              <a href={`mailto:${profile.email}`} className="btn btn-ghost h-11 text-sm">
                {c.emailMe}
                <Icon name="arrowUpRight" size={16} />
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-8 text-sm" data-reveal="up">
            <div className="flex flex-col gap-1">
              <dt className="label text-fg-faint">{c.localTime}</dt>
              <dd className="text-lg text-fg">
                <LocalTime locale={locale} />
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="label text-fg-faint">{dict.hero.based}</dt>
              <dd className="text-lg text-fg">{profile.location[locale]}</dd>
            </div>
            <div className="col-span-2 flex flex-col gap-1">
              <dt className="label text-fg-faint">{dict.hero.available}</dt>
              <dd className="text-fg">{profile.availability[locale]}</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-4" data-reveal="up">
            <p className="label text-fg-faint">{c.elsewhere}</p>
            <SocialDock locale={locale} label={dict.a11y.social} size="lg" />
          </div>
        </div>

        <div className="relative self-start rounded-[2rem] border border-[var(--line)] bg-ink-2/80 p-6 shadow-[var(--shadow-lift)] backdrop-blur md:p-10" data-reveal="up" data-delay="0.1">
          <ContactForm locale={locale} dict={dict} />
        </div>
      </div>
    </section>
  );
}
