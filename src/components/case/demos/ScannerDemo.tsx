"use client";

import { useEffect, useState } from "react";
import Lottie from "@/components/motion/Lottie";
import scanAnim from "@/assets/animations/scan.json";
import type { Dictionary } from "@/i18n/dictionary";
import { reducedMotion } from "@/lib/motion";

/** The check-in flow as a looping diagram: an original Lottie scanner + the four real steps in the code. */
export default function ScannerDemo({ labels }: { labels: Dictionary["demos"]["scanner"] }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % labels.steps.length), 1800);
    return () => window.clearInterval(id);
  }, [labels.steps.length]);

  return (
    <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-ink-3 p-7 md:grid-cols-[auto_1fr] md:p-9">
      <div className="mx-auto grid size-44 place-items-center rounded-[2rem] bg-black ring-1 ring-white/10">
        <Lottie data={scanAnim} loop className="size-36" label={labels.steps[0].v} />
      </div>
      <ol className="flex flex-col gap-2">
        {labels.steps.map((s, i) => (
          <li
            key={s.k}
            className={`flex items-start gap-4 rounded-xl border px-4 py-3 transition-all duration-500 ${i === step ? "border-amber bg-amber/10" : "border-white/10 opacity-60"}`}
          >
            <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full font-mono text-xs ${i === step ? "bg-amber text-ink" : "bg-white/10"}`} dir="ltr">
              {i + 1}
            </span>
            <span>
              <span className="font-semibold">{s.k}</span> <span className="text-fg-muted">{s.v}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
