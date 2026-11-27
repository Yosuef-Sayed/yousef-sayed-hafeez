import Monogram from "@/assets/illustrations/Monogram";
import SocialDock from "@/components/ui/SocialDock";
import { Icon } from "@/components/ui/Icon";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

const NAV = ["about", "experience", "work", "skills", "education", "leadership", "certificates", "contact"] as const;

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = 2026;
  return (
    <footer className="relative overflow-hidden border-t border-[var(--line)] bg-ink pt-20 grain">
      <div className="container-x grid gap-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="flex flex-col gap-6">
          <Monogram size={56} />
          <p className="max-w-xs text-fg-muted">{dict.footer.line}</p>
          <SocialDock locale={locale} label={dict.a11y.social} />
        </div>
        <nav aria-label={dict.a11y.mainNav}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {NAV.map((id) => (
              <li key={id}>
                <a href={`/${locale}#${id}`} className="link-underline text-fg-muted transition-colors hover:text-fg">
                  {dict.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col items-start gap-3">
          {([
            ["en", profile.cv.en, dict.footer.cvEn],
            ["ar", profile.cv.ar, dict.footer.cvAr],
          ] as const).map(([lang, href, text]) => (
            <div key={lang} className="flex items-center gap-2">
              <a href={href} target="_blank" rel="noopener" type="application/pdf" hrefLang={lang} className="group flex items-center gap-3 text-fg">
                <span className="grid size-10 place-items-center rounded-full border border-[var(--line-strong)] transition-colors group-hover:border-amber group-hover:text-amber">
                  <Icon name="file" size={16} />
                </span>
                <span className="link-underline">{text}</span>
                <span className="sr-only">({dict.a11y.external})</span>
              </a>
              <a href={href} download className="grid size-8 place-items-center rounded-full text-fg-faint transition-colors hover:text-amber" aria-label={`${dict.hero.download} — ${text}`} title={dict.hero.download}>
                <Icon name="download" size={15} />
              </a>
            </div>
          ))}
          <a href="#top" className="mt-4 flex items-center gap-2 text-sm text-fg-muted hover:text-amber" data-no-transition>
            <Icon name="arrowUp" size={16} />
            {dict.a11y.backToTop}
          </a>
        </div>
      </div>

      {/* oversized wordmark, cut by the page edge */}
      <div className="container-x mt-20 select-none" aria-hidden="true">
        <p
          className="font-display text-[clamp(4rem,17vw,17rem)] font-bold leading-[0.78] tracking-[-0.06em] text-transparent rtl:leading-[1.1] rtl:tracking-normal"
          style={{ WebkitTextStroke: "1px rgb(240 232 218 / 0.22)" }}
          data-reveal="fade"
        >
          {profile.name[locale]}
        </p>
      </div>

      <div className="container-x flex flex-col gap-3 border-t border-[var(--line)] py-6 text-xs text-fg-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <span dir="ltr">{year}</span> {profile.fullName[locale]}. {dict.footer.rights}
        </p>
        <p dir="ltr">{dict.footer.stack}</p>
      </div>
    </footer>
  );
}
