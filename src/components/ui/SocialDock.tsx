import { socials } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { Brand } from "./Icon";
import { BRANDS, type BrandKey } from "@/assets/icons/brands";

/**
 * Brand icon dock. Each mark sits on a plate; on hover/focus the plate fills with
 * the brand colour, the mark turns white and a tooltip names the platform + handle.
 */
export default function SocialDock({ locale, label, size = "md", tone = "dark" }: { locale: Locale; label: string; size?: "md" | "lg"; tone?: "dark" | "paper" }) {
  const box = size === "lg" ? "size-14" : "size-12";
  const icon = size === "lg" ? 22 : 19;
  return (
    <ul className="flex flex-wrap gap-2.5" aria-label={label}>
      {socials.map((s) => {
        const external = s.href.startsWith("http");
        return (
          <li key={s.id} className="group/s relative">
            <a
              href={s.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer me" : undefined}
              aria-label={`${s.label[locale]}: ${s.handle}`}
              data-magnetic
              className={[
                "relative grid place-items-center overflow-hidden rounded-2xl border transition-[border-color,color,transform] duration-500",
                box,
                tone === "dark" ? "border-[var(--line-strong)] text-fg" : "border-[var(--line-strong)] text-on-paper",
                "hover:border-transparent hover:text-white focus-visible:border-transparent focus-visible:text-white",
              ].join(" ")}
              style={{ ["--brand" as string]: brandHex(s.brand) }}
            >
              <span className="absolute inset-0 translate-y-full bg-[var(--brand)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/s:translate-y-0 group-focus-within/s:translate-y-0" />
              <span className="relative">
                <Brand name={s.brand} size={icon} />
              </span>
            </a>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[calc(100%+10px)] start-1/2 z-20 flex -translate-x-1/2 translate-y-1 flex-col items-center whitespace-nowrap rounded-lg bg-fg px-3 py-2 text-center text-ink opacity-0 shadow-xl transition-all duration-300 group-hover/s:translate-y-0 group-hover/s:opacity-100 group-focus-within/s:translate-y-0 group-focus-within/s:opacity-100 rtl:translate-x-1/2"
            >
              <span className="text-[13px] font-semibold leading-tight">{s.label[locale]}</span>
              <span className="font-mono text-[10.5px] leading-tight opacity-70" dir="ltr">
                {s.handle}
              </span>
              <span className="absolute -bottom-1 start-1/2 size-2 -translate-x-1/2 rotate-45 bg-fg rtl:translate-x-1/2" />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function brandHex(b: BrandKey) {
  // GitHub's brand colour is near-black; lift it so the fill reads on the dark page.
  if (b === "github") return "#2b3137";
  return BRANDS[b].hex;
}
