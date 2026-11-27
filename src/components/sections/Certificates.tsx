"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import Lightbox, { type LightboxItem } from "@/components/ui/Lightbox";
import { Brand, Icon } from "@/components/ui/Icon";
import { certificates, type CertCategory, type Certificate } from "@/content/certificates";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { formatDay, formatMonth } from "@/i18n/format";
import { gsap, reducedMotion } from "@/lib/motion";

type Filter = "all" | CertCategory;

function IssuerMark({ mark }: { mark: Certificate["issuerMark"] }) {
  const base = "grid size-9 shrink-0 place-items-center rounded-full border border-[var(--line-strong)] bg-paper text-on-paper";
  switch (mark) {
    case "udemy":
      return <span className={base}><Brand name="udemy" size={15} colored /></span>;
    case "coursera":
      return <span className={base}><Brand name="coursera" size={15} colored /></span>;
    case "gdg":
      return <span className={base}><Brand name="google" size={15} colored /></span>;
    case "ibm":
      return <span className={`${base} font-mono text-[10px] font-bold tracking-tight`}>IBM</span>;
    case "cls":
      return <span className={`${base} font-mono text-[10px] font-bold`}>CLS</span>;
    case "blackhorse":
      return <span className={`${base} font-mono text-[10px] font-bold`}>BH</span>;
    case "techexpo":
      return <span className={`${base} font-mono text-[10px] font-bold`}>TX</span>;
  }
}

const dateOf = (c: Certificate, locale: Locale) => {
  const one = (d: string) => (d.length > 7 ? formatDay(d, locale) : formatMonth(d, locale, "long"));
  return c.dateEnd ? `${one(c.date)} – ${one(c.dateEnd)}` : one(c.date);
};

export default function Certificates({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const d = dict.certificates;
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const grid = useRef<HTMLUListElement>(null);

  const list = useMemo(() => (filter === "all" ? certificates : certificates.filter((c) => c.category === filter)), [filter]);
  const counts = useMemo(() => {
    const m: Record<Filter, number> = { all: certificates.length, internship: 0, course: 0, recognition: 0, event: 0 };
    certificates.forEach((c) => m[c.category]++);
    return m;
  }, []);

  const changeFilter = (f: Filter) => {
    if (f === filter) return;
    if (reducedMotion() || !grid.current) return setFilter(f);
    gsap.to(grid.current.children, {
      opacity: 0,
      y: 16,
      duration: 0.25,
      stagger: 0.02,
      onComplete: () => {
        setFilter(f);
        requestAnimationFrame(() => grid.current && gsap.fromTo(grid.current.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05 }));
      },
    });
  };

  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${-ny * 8}deg`);
    el.style.setProperty("--ry", `${nx * 10}deg`);
    el.style.setProperty("--gx", `${(nx + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(ny + 0.5) * 100}%`);
  };
  const untilt = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 1600);
    } catch {}
  };

  const items: LightboxItem[] = list.map((c) => ({
    id: c.id,
    src: c.image.src,
    w: c.image.w,
    h: c.image.h,
    alt: `${c.title[locale]} — ${c.issuer[locale]}`,
    title: c.title[locale],
    subtitle: c.issuer[locale],
    panel: (
      <div className="mt-6 flex flex-col gap-6">
        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-sm">
          <dt className="text-fg-faint">{c.dateSource === "posted" ? dict.lightbox.posted : dict.lightbox.issued}</dt>
          <dd>{dateOf(c, locale)}</dd>
          <dt className="text-fg-faint">{dict.lightbox.issuer}</dt>
          <dd><bdi>{c.issuer[locale]}</bdi></dd>
          {c.credentialId ? (
            <>
              <dt className="text-fg-faint">{dict.lightbox.credential}</dt>
              <dd className="flex items-center gap-2">
                <code className="break-all font-mono text-xs text-fg" dir="ltr">{c.credentialId}</code>
                <button type="button" onClick={() => copy(c.credentialId!)} className="shrink-0 rounded-md border border-white/15 px-2 py-0.5 text-xs text-fg-muted hover:border-amber hover:text-amber">
                  {copied === c.credentialId ? dict.lightbox.copied : dict.lightbox.copy}
                </button>
              </dd>
            </>
          ) : null}
        </dl>
        <ul className="flex flex-wrap gap-1.5">
          {c.details.map((x) => (
            <li key={x.en} className="chip text-xs">{x[locale]}</li>
          ))}
        </ul>
        <p className="leading-relaxed text-fg-muted">{c.description[locale]}</p>
        {c.topics ? (
          <div className="flex flex-col gap-2">
            <p className="label text-fg-faint">{dict.lightbox.topics}</p>
            <ul className="flex flex-wrap gap-1.5">
              {c.topics.map((t) => (
                <li key={t.en} className="chip text-xs text-fg-muted">{t[locale]}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="flex flex-col gap-2.5 pt-2">
          {c.verify ? (
            <a href={c.verify} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-12 justify-center">
              <Icon name="shield" size={18} /> {dict.lightbox.verify}
              <span className="sr-only">({dict.a11y.external})</span>
            </a>
          ) : null}
          {c.source ? (
            <a href={c.source.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost h-12 justify-center">
              <Icon name="link" size={18} /> {dict.lightbox.source}: {c.source.label[locale]}
              <span className="sr-only">({dict.a11y.external})</span>
            </a>
          ) : null}
          <a href={c.image.src} download className="btn btn-ghost h-12 justify-center">
            <Icon name="download" size={18} /> {dict.lightbox.download}
          </a>
          {!c.verify && !c.source ? <p className="text-xs text-fg-faint">{dict.lightbox.noLink}</p> : null}
        </div>
      </div>
    ),
  }));

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="on-paper relative z-10 -mt-10 rounded-t-[2.5rem] py-[var(--spacing-section)] md:rounded-t-[4rem]">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeader id="certificates-title" index={d.index} label={d.label} title={d.title} intro={d.intro} />
          <div className="flex flex-wrap gap-2" role="group" aria-label={d.label} data-reveal="up">
            {(Object.keys(d.filters) as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => changeFilter(f)}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === f ? "border-on-paper bg-on-paper text-paper" : "border-[var(--line-strong)] hover:border-on-paper"}`}
              >
                {d.filters[f]}
                <span className="font-mono text-[10px] opacity-60" dir="ltr">{counts[f]}</span>
              </button>
            ))}
          </div>
        </div>

        <ul ref={grid} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={(e) => {
                  setOrigin(e.currentTarget.querySelector(".cert-img")?.getBoundingClientRect() ?? null);
                  setOpen(i);
                }}
                onPointerMove={tilt}
                onPointerLeave={untilt}
                data-cursor={d.view}
                aria-label={`${d.view}: ${c.title[locale]} — ${c.issuer[locale]}`}
                className="group block h-full w-full text-start [perspective:1200px]"
              >
                <div
                  className="relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-[var(--line)] bg-paper-2 p-3 transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] group-hover:shadow-[0_40px_80px_-40px_rgb(21_19_15/0.45)]"
                >
                  {/* mat + frame */}
                  <div className="relative overflow-hidden rounded-[1.1rem] bg-[#f7f4ee] p-[6%] shadow-[inset_0_0_0_1px_rgb(21_19_15/0.08),inset_0_2px_8px_rgb(21_19_15/0.06)]">
                    <div className="cert-img relative aspect-[4/3]">
                      <Image
                        src={c.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30rem, (min-width: 640px) 45vw, 90vw"
                        quality={85}
                        className="object-contain drop-shadow-[0_10px_18px_rgb(21_19_15/0.28)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                      />
                      <span
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        style={{ background: "radial-gradient(40% 50% at var(--gx,50%) var(--gy,50%), rgb(255 255 255 / 0.45), transparent 70%)", mixBlendMode: "soft-light" }}
                      />
                    </div>
                    <span className="absolute end-3 top-3 grid size-9 place-items-center rounded-full bg-on-paper text-paper opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Icon name="expand" size={16} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 px-2 pb-2 pt-4">
                    <div className="flex items-center gap-3">
                      <IssuerMark mark={c.issuerMark} />
                      <div className="min-w-0">
                        <p className="truncate text-sm text-on-paper-muted"><bdi>{c.issuer[locale]}</bdi></p>
                        <p className="label text-on-paper-muted/80">
                          {c.dateSource === "posted" ? `${dict.lightbox.postedShort} ` : ""}
                          {dateOf(c, locale)}
                        </p>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold leading-snug">{c.title[locale]}</h3>
                    <div className="mt-auto flex flex-wrap items-center gap-2">
                      {c.details.map((x) => (
                        <span key={x.en} className="chip border-[var(--line-strong)] text-xs">{x[locale]}</span>
                      ))}
                      {c.verify ? (
                        <span className="chip border-ok/50 text-xs text-[#1f7a52]"><Icon name="shield" size={13} /> {dict.lightbox.verify}</span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null ? (
        <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} labels={dict.lightbox} origin={origin} />
      ) : null}
    </section>
  );
}
