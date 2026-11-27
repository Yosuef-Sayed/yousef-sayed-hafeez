/** Instrument dial: 120 ticks, a label every 30°. Original artwork for the hero. */
export default function DialRing({ className = "" }: { className?: string }) {
  const ticks = Array.from({ length: 120 }, (_, i) => i * 3);
  return (
    <svg viewBox="-110 -110 220 220" className={className} aria-hidden="true" fill="none">
      <circle r="104" stroke="currentColor" strokeOpacity="0.16" strokeWidth="0.35" />
      <circle r="92" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.35" strokeDasharray="0.6 2.4" />
      {ticks.map((deg) => {
        const major = deg % 30 === 0;
        const mid = deg % 15 === 0;
        const r1 = 104;
        const r2 = major ? 97 : mid ? 99.5 : 101.5;
        const a = ((deg - 90) * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={(r1 * Math.cos(a)).toFixed(2)}
            y1={(r1 * Math.sin(a)).toFixed(2)}
            x2={(r2 * Math.cos(a)).toFixed(2)}
            y2={(r2 * Math.sin(a)).toFixed(2)}
            stroke={major ? "var(--color-amber)" : "currentColor"}
            strokeOpacity={major ? 0.9 : 0.35}
            strokeWidth={major ? 0.7 : 0.35}
          />
        );
      })}
      {ticks
        .filter((d) => d % 30 === 0)
        .map((deg) => {
          const a = ((deg - 90) * Math.PI) / 180;
          const r = 88;
          return (
            <text
              key={`t${deg}`}
              x={(r * Math.cos(a)).toFixed(2)}
              y={(r * Math.sin(a)).toFixed(2)}
              fill="currentColor"
              fillOpacity="0.45"
              fontSize="4.2"
              fontFamily="var(--font-jetbrains), monospace"
              textAnchor="middle"
              dominantBaseline="middle"
              transform={`rotate(${deg} ${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)})`}
            >
              {String(deg).padStart(3, "0")}
            </text>
          );
        })}
    </svg>
  );
}
