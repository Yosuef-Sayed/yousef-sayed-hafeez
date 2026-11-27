"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionary";
import { reducedMotion } from "@/lib/motion";

const COMMANDS = ["flutter pub add quran_pages_with_ayah_detector", "dart run quran_pages_with_ayah_detector:quran_assets_cli fetch-assets"];

/** Types the real setup commands from the package README, then lists what the tool does. */
export default function CliDemo({ labels }: { labels: Dictionary["demos"]["cli"] }) {
  const box = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState<string[]>(COMMANDS.map(() => ""));
  const [steps, setSteps] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reducedMotion()) {
      const id = requestAnimationFrame(() => {
        setTyped(COMMANDS);
        setSteps(labels.steps.length);
      });
      return () => cancelAnimationFrame(id);
    }
    let cancelled = false;
    const timers: number[] = [];
    const start = () => {
      setTyped(COMMANDS.map(() => ""));
      setSteps(0);
      let delay = 300;
      COMMANDS.forEach((cmd, ci) => {
        for (let i = 1; i <= cmd.length; i++) {
          delay += 22 + (cmd[i - 1] === " " ? 40 : 0);
          timers.push(window.setTimeout(() => !cancelled && setTyped((t) => t.map((v, k) => (k === ci ? cmd.slice(0, i) : v))), delay));
        }
        delay += 450;
      });
      labels.steps.forEach((_, i) => timers.push(window.setTimeout(() => !cancelled && setSteps(i + 1), delay + i * 700)));
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        start();
        io.disconnect();
      }
    }, { threshold: 0.4 });
    if (box.current) io.observe(box.current);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      io.disconnect();
    };
  }, [run, labels.steps]);

  return (
    <div ref={box} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b0a09] shadow-[var(--shadow-lift)]" dir="ltr">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ms-3 font-mono text-xs text-fg-faint">~/my_quran_app</span>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="ms-auto rounded-md border border-white/15 px-2 py-0.5 text-xs text-fg-muted hover:border-amber hover:text-amber">
          {labels.replay}
        </button>
      </div>
      <div className="min-h-[15rem] p-5 font-mono text-[0.82rem] leading-relaxed md:text-sm" aria-label={COMMANDS.join(" ; ")}>
        {COMMANDS.map((cmd, i) => (
          <p key={cmd} className={typed[i] ? "" : "invisible"}>
            <span className="text-amber">$</span> <span className="text-fg">{typed[i]}</span>
            {typed[i] && typed[i].length < cmd.length ? <span className="ms-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-fg" /> : null}
          </p>
        ))}
        <ul className="mt-3 flex flex-col gap-1.5">
          {labels.steps.map((s, i) => (
            <li key={s} className={`flex gap-3 transition-all duration-500 ${i < steps ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}>
              <span className="text-ok">✓</span>
              <span className="text-fg-muted">{s}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
