"use client";

import { useState } from "react";
import Image from "next/image";
import Phone from "@/components/ui/Phone";
import Lightbox from "@/components/ui/Lightbox";
import type { Shot } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

/** Real screenshots in drawn phones; each opens full size in the shared viewer. */
export default function ScreensGallery({ shots, name, locale, labels, accent }: { shots: Shot[]; name: string; locale: Locale; labels: Dictionary["lightbox"]; accent: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  return (
    <>
      <ul className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-width:thin] md:gap-10" data-lenis-prevent>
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
    </>
  );
}
