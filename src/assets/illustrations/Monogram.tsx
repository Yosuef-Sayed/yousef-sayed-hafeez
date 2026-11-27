/** "YS" monogram — drawn for this site. Strokes are separate paths so they can be drawn on. */
export const MONO_Y = "M8 14 20 31 32 14M20 31v19";
export const MONO_S =
  "M55 19.5c-1.6-3.6-4.8-5.5-8.7-5.5-4.9 0-8.3 2.9-8.3 7.2 0 10.6 17.6 6.8 17.6 17.7 0 4.6-3.8 8.1-9 8.1-4.2 0-7.5-2.1-9.1-5.5";

export default function Monogram({ size = 40, className = "", title }: { size?: number; className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 68 64"
      width={size}
      height={(size * 64) / 68}
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="square"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path className="mono-y" d={MONO_Y} />
      <path className="mono-s" d={MONO_S} />
      <circle className="mono-dot" cx="63" cy="48" r="2.6" fill="var(--color-amber)" stroke="none" />
    </svg>
  );
}
