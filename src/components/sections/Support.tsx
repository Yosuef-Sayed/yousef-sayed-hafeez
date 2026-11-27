import { Brand, Icon } from "@/components/ui/Icon";
import type { BrandKey } from "@/assets/icons/brands";
import type { Dictionary } from "@/i18n/dictionary";

/** bg/fg: the brand tile; tint: the brand colour used for the hover wash and border. */
const OPTIONS: { id: "coffee" | "paypal"; href: string; handle: string; brand: BrandKey; bg: string; fg: string; tint: string }[] = [
  { id: "coffee", href: "https://www.buymeacoffee.com/youssef_sayed", handle: "buymeacoffee.com/youssef_sayed", brand: "buymeacoffee", bg: "#FFDD00", fg: "#0D0C22", tint: "#FFDD00" },
  { id: "paypal", href: "https://paypal.me/yosfsyd", handle: "paypal.me/yosfsyd", brand: "paypal", bg: "#002991", fg: "#FFFFFF", tint: "#009CDE" },
];

/** A quiet, optional way to support the work — after the contact section, before the footer. */
export default function Support({ dict }: { dict: Dictionary }) {
  const s = dict.support;
  return (
    <section id="support" aria-labelledby="support-title" className="relative bg-ink-2">
      <div className="container-x">
        <div className="grid items-center gap-10 border-t border-[var(--line)] py-16 md:py-20 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="flex max-w-xl flex-col gap-4" data-reveal="up">
            <p className="label flex items-center gap-2.5 text-fg-faint">
              <Icon name="heart" size={15} className="text-amber" />
              {s.label}
            </p>
            <h2 id="support-title" className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] rtl:leading-[1.3] rtl:tracking-normal">
              {s.title} <span className="accent text-amber">{s.titleAccent}</span>
            </h2>
            <p className="leading-relaxed text-fg-muted text-pretty">{s.body}</p>
          </div>

          <ul className="flex flex-col gap-3 sm:flex-row" data-reveal="up" data-delay="0.1">
            {OPTIONS.map((o) => (
              <li key={o.id}>
                <a
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="support-btn group relative flex min-w-[16.5rem] items-center gap-4 overflow-hidden rounded-[1.25rem] border border-[var(--line-strong)] bg-ink py-3.5 pe-5 ps-3.5 transition-[border-color,translate] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--brand)_55%,transparent)] focus-visible:-translate-y-0.5"
                  style={{ "--brand": o.tint } as React.CSSProperties}
                  data-magnetic
                >
                  {/* brand tint that rises on hover */}
                  <span className="pointer-events-none absolute inset-0 -z-0 translate-y-full bg-[color-mix(in_srgb,var(--brand)_12%,transparent)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-focus-visible:translate-y-0" />
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-105" style={{ background: o.bg, color: o.fg }}>
                    <Brand name={o.brand} size={22} />
                  </span>
                  <span className="relative flex min-w-0 flex-col">
                    <span className="font-semibold text-fg">{s[o.id]}</span>
                    <span className="truncate font-mono text-xs text-fg-faint" dir="ltr">{o.handle}</span>
                  </span>
                  <Icon name="arrowUpRight" size={18} className="relative ms-auto shrink-0 text-fg-faint transition-[color,translate] duration-500 group-hover:-translate-y-0.5 group-hover:text-fg" />
                  <span className="sr-only">({dict.a11y.external})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="pb-12 text-xs text-fg-faint" data-reveal="fade">{s.note}</p>
      </div>
    </section>
  );
}
