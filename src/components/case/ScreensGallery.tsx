"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Phone from "@/components/ui/Phone";
import Lightbox from "@/components/ui/Lightbox";
import { Icon } from "@/components/ui/Icon";
import type { Shot } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { reducedMotion } from "@/lib/motion";

/**
 * Real screenshots in drawn phones; each opens full size in the shared viewer.
 *
 * Scrolling is horizontal only, and only when the phones don't fit:
 * - the track never scrolls vertically (overflow-y hidden, room for the hover lift),
 * - vertical wheel/trackpad gestures keep scrolling the page (Lenis), horizontal ones
 *   scroll the track natively (data-lenis-prevent-horizontal), touch swipes natively,
 * - arrows appear only when there is something to scroll to, and follow RTL.
 */
export default function ScreensGallery({ shots, name, locale, labels, accent }: { shots: Shot[]; name: string; locale: Locale; labels: Dictionary["lightbox"]; accent: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ scrollable: false, atStart: true, atEnd: true, progress: 0 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft); // RTL scrollLeft runs 0 → negative
    setEdges({ scrollable: max > 2, atStart: pos <= 2, atEnd: pos >= max - 2, progress: max > 0 ? pos / max : 0 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * el.clientWidth * 0.8, behavior: reducedMotion() ? "auto" : "smooth" });
  };

  return (
    <div className="relative flex flex-col gap-6">
      <ul
        ref={track}
        className="flex snap-x snap-proximity gap-6 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth pt-3 pb-2 [scrollbar-width:none] md:gap-10 [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent-horizontal
        aria-label={name}
      >
        {shots.map((s, i) => (
          <li key={s.src} className="shrink-0 snap-start" data-reveal="up" data-delay={String(i * 0.06)}>
            <figure className="flex w-52 flex-col gap-4 md:w-60">
              <button
                type="button"
                className="group block text-start"
                onClick={(e) => {
                  setOrigin(e.currentTarget.getBoundingClientRect());
                  setOpen(i);
                }}
                aria-label={`${labels.zoomIn}: ${s.alt[locale]}`}
                data-cursor={labels.zoomIn}
              >
                <Phone glow={i === 0 ? accent : undefined} className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2">
                  <Image src={s.src} alt={s.alt[locale]} width={s.w} height={s.h} sizes="16rem" className="size-full object-cover object-top" />
                </Phone>
              </button>
              <figcaption className="text-sm text-fg-muted">
                <span className="me-2 font-mono text-xs text-amber" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                {s.alt[locale]}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {edges.scrollable ? (
        <div className="flex items-center gap-4">
          <span className="relative h-px flex-1 bg-[var(--line-strong)]" aria-hidden="true">
            <span
              className="absolute inset-y-0 start-0 bg-amber transition-[width] duration-300"
              style={{ width: `${Math.max(12, edges.progress * 100)}%` }}
            />
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => page(-1)}
              disabled={edges.atStart}
              aria-label={labels.prevShot}
              className="grid size-11 place-items-center rounded-full border border-[var(--line-strong)] text-fg transition-colors hover:border-amber hover:text-amber disabled:pointer-events-none disabled:opacity-30"
            >
              <Icon name="arrow" size={18} className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => page(1)}
              disabled={edges.atEnd}
              aria-label={labels.nextShot}
              className="grid size-11 place-items-center rounded-full border border-[var(--line-strong)] text-fg transition-colors hover:border-amber hover:text-amber disabled:pointer-events-none disabled:opacity-30"
            >
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      ) : null}

      {open !== null ? (
        <Lightbox
          items={shots.map((s, i) => ({ id: `${name}-${i}`, src: s.src, w: s.w, h: s.h, alt: s.alt[locale], title: name, subtitle: s.alt[locale] }))}
          index={open}
          onIndex={setOpen}
          onClose={() => setOpen(null)}
          labels={labels}
          origin={origin}
        />
      ) : null}
    </div>
  );
}
