"use client";

import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/dictionary";
import { hasLocale } from "@/i18n/config";
import DialRing from "@/assets/illustrations/DialRing";

export default function NotFound() {
  const seg = usePathname()?.split("/")[1] ?? "en";
  const locale = hasLocale(seg) ? seg : "en";
  const d = getDictionary(locale).notFound;
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 grain">
      <DialRing className="pointer-events-none absolute size-[46rem] max-w-none animate-[spin_90s_linear_infinite] text-fg opacity-40" />
      <div className="relative flex flex-col items-center gap-6 text-center">
        <p className="font-mono text-sm text-amber" dir="ltr">404 · NO SIGNAL</p>
        <h1 className="section-title max-w-3xl text-[clamp(2.4rem,6vw,5rem)]">{d.title}</h1>
        <p className="text-fg-muted">{d.body}</p>
        <a href={`/${locale}`} className="btn btn-primary mt-4">{d.home}</a>
      </div>
    </section>
  );
}
