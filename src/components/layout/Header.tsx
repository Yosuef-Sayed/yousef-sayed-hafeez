"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Monogram from "@/assets/illustrations/Monogram";
import { Icon } from "@/components/ui/Icon";
import { switchLocalePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { gsap, lockScroll, reducedMotion } from "@/lib/motion";

const SECTIONS = ["about", "experience", "work", "skills", "certificates", "contact"] as const;
const ALL = ["about", "experience", "work", "skills", "education", "leadership", "certificates", "contact"] as const;

export default function Header({ locale, dict, cv }: { locale: Locale; dict: Dictionary; cv: string }) {
  const pathname = usePathname();
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const active = isHome ? activeId : "";
  const other: Locale = locale === "en" ? "ar" : "en";
  const href = (id: string) => (isHome ? `#${id}` : `/${locale}#${id}`);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ALL.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [isHome, pathname]);

  // mobile menu choreography + focus handling
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    lockScroll(open);
    const o = document.documentElement.dir === "rtl" ? "0% 0%" : "100% 0%";
    if (open) {
      el.hidden = false;
      const links = el.querySelectorAll(".menu-item");
      if (!reducedMotion()) {
        gsap.fromTo(el, { clipPath: `circle(0% at ${o})` }, { clipPath: `circle(150% at ${o})`, duration: 0.9, ease: "expo.inOut" });
        gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.05, delay: 0.25 });
      }
      el.querySelector<HTMLElement>("a")?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
        if (e.key === "Tab") {
          const f = el.querySelectorAll<HTMLElement>("a, button");
          const first = f[0];
          const last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    } else if (!el.hidden) {
      const done = () => {
        el.hidden = true;
        btnRef.current?.focus();
      };
      if (reducedMotion()) done();
      else gsap.to(el, { clipPath: `circle(0% at ${o})`, duration: 0.6, ease: "expo.inOut", onComplete: done });
    }
  }, [open]);

  // close the menu when the route changes (state reset during render, no effect needed)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-ink">
        {dict.a11y.skip}
      </a>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[var(--ease-out-expo)]"
        style={{ transform: hidden && !open ? "translateY(-110%)" : "none" }}
      >
        <div className="container-x pt-3">
          <div
            className={[
              "flex h-14 items-center justify-between gap-4 rounded-full border ps-3 pe-2 transition-[background-color,border-color,backdrop-filter] duration-500",
              scrolled || open ? "border-[rgb(240_232_218/0.10)] bg-[rgb(12_11_10/0.72)] backdrop-blur-xl" : "border-transparent bg-transparent",
            ].join(" ")}
          >
            <a href={`/${locale}`} className="flex items-center gap-3 rounded-full ps-1 text-fg" aria-label={`${dict.nav.home} — Yousef Sayed`} data-transition-label="Yousef Sayed">
              <Monogram size={34} />
              <span className="hidden text-sm font-semibold sm:inline">{locale === "ar" ? "يوسف سيد" : "Yousef Sayed"}</span>
            </a>

            <nav aria-label={dict.a11y.mainNav} className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {SECTIONS.map((id) => (
                  <li key={id}>
                    <a
                      href={href(id)}
                      aria-current={active === id ? "true" : undefined}
                      className={[
                        "relative rounded-full px-3.5 py-2 text-[0.9rem] transition-colors duration-300",
                        active === id ? "text-fg" : "text-fg-muted hover:text-fg",
                      ].join(" ")}
                      data-transition-label={dict.nav[id]}
                    >
                      {active === id && <span className="absolute inset-0 -z-10 rounded-full bg-[rgb(240_232_218/0.08)]" />}
                      {dict.nav[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              <a
                href={switchLocalePath(pathname, other)}
                hrefLang={other}
                lang={other}
                aria-label={dict.a11y.switchLang}
                title={dict.a11y.switchLang}
                className="grid h-10 min-w-10 place-items-center rounded-full border border-[var(--line-strong)] px-3 text-sm font-semibold text-fg transition-colors hover:border-amber hover:text-amber"
                data-transition-label={dict.a11y.langName}
                data-cursor={dict.a11y.langName}
              >
                {dict.a11y.langShort}
              </a>
              <a
                href={cv}
                target="_blank"
                rel="noopener"
                type="application/pdf"
                title={dict.hero.viewCv}
                className="hidden h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-semibold text-ink transition-colors hover:bg-amber sm:flex"
              >
                <Icon name="file" size={16} />
                {dict.nav.cv}
                <span className="sr-only">({dict.a11y.external})</span>
              </a>
              <button
                ref={btnRef}
                type="button"
                className="grid size-10 place-items-center rounded-full border border-[var(--line-strong)] text-fg lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? dict.a11y.closeMenu : dict.a11y.openMenu}
                onClick={() => setOpen((v) => !v)}
              >
                <Icon name={open ? "close" : "menu"} size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        hidden
        className="fixed inset-0 z-40 bg-ink grain lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label={dict.a11y.mainNav}
      >
        <div className="container-x flex h-full flex-col justify-between pb-10 pt-28">
          <ul className="flex flex-col gap-1">
            {ALL.map((id, i) => (
              <li key={id} className="overflow-hidden">
                <a href={href(id)} onClick={() => setOpen(false)} className="menu-item flex items-baseline gap-4 py-1.5 text-[clamp(2.1rem,9vw,3.4rem)] font-semibold leading-tight tracking-tight">
                  <span className="label text-amber">{String(i + 1).padStart(2, "0")}</span>
                  {dict.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a href={cv} target="_blank" rel="noopener" type="application/pdf" className="btn btn-primary">
              <Icon name="file" size={18} /> {dict.hero.viewCv}
              <span className="sr-only">({dict.a11y.external})</span>
            </a>
            <a href={cv} download className="btn btn-ghost">
              <Icon name="download" size={18} /> {dict.hero.download}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
