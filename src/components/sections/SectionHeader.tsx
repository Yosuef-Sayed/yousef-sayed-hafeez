import { Lines } from "@/components/motion/Split";

/** "01 — About" + a two-line title whose last line is the accent face. */
export default function SectionHeader({
  index,
  label,
  title,
  intro,
  id,
  className = "",
}: {
  index: string;
  label: string;
  title: string[];
  intro?: string;
  id: string;
  className?: string;
}) {
  return (
    <header className={`flex flex-col gap-6 ${className}`}>
      <p className="label flex items-center gap-3 opacity-70" data-reveal="fade">
        <span className="font-mono text-amber" dir="ltr">{index}</span>
        <span className="h-px w-8 bg-current opacity-40" />
        {label}
      </p>
      <Lines as="h2" id={id} lines={title} accentLast className="section-title text-balance" />
      {intro ? (
        <p className="max-w-xl text-[length:var(--text-lead)] leading-relaxed opacity-75 text-pretty" data-reveal="up" data-delay="0.15">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
