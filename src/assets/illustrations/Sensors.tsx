/* Original line illustrations for the experience cards. Stroke-based so they can draw on. */

/** Top view of a car with camera cone, LiDAR rings and radar arcs. */
export function SensorSweep({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 140" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.6">
        {[22, 40, 58, 76].map((r) => (
          <circle key={r} cx="120" cy="78" r={r} strokeDasharray="2 3" />
        ))}
      </g>
      <path className="draw" d="M120 78 L210 30 M120 78 L210 126" stroke="var(--color-amber)" strokeOpacity="0.55" strokeWidth="0.8" />
      <path className="draw" d="M176 44 Q192 78 176 112" stroke="var(--color-amber)" strokeWidth="1.2" />
      <path className="draw" d="M192 36 Q212 78 192 120" stroke="var(--color-amber)" strokeOpacity="0.6" strokeWidth="1" />
      <path className="draw" d="M64 50 Q48 78 64 106" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
      <g className="draw" stroke="currentColor" strokeWidth="1.4">
        <rect x="100" y="62" width="44" height="32" rx="9" />
        <path d="M128 64v28M108 66h8M108 90h8" />
      </g>
      {Array.from({ length: 26 }, (_, i) => {
        const a = (i / 26) * Math.PI * 2;
        const r = 30 + ((i * 37) % 45);
        return <circle key={i} cx={(120 + Math.cos(a) * r).toFixed(1)} cy={(78 + Math.sin(a) * r * 0.62).toFixed(1)} r="1.1" fill="var(--color-amber)" fillOpacity={0.35 + ((i * 13) % 50) / 100} />;
      })}
    </svg>
  );
}

/** A phone wireframe with screens linked into a flow. */
export function FlowWire({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 140" className={className} fill="none" aria-hidden="true">
      <g className="draw" stroke="currentColor" strokeWidth="1.2">
        <rect x="24" y="22" width="52" height="96" rx="9" />
        <rect x="94" y="22" width="52" height="96" rx="9" />
        <rect x="164" y="22" width="52" height="96" rx="9" />
      </g>
      <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="1">
        <path d="M32 40h36M32 48h24M32 92h36M102 40h36M102 52h36M102 64h36M102 76h20M172 40h36M172 100h36" />
        <rect x="32" y="58" width="36" height="24" rx="3" />
        <rect x="172" y="52" width="36" height="40" rx="3" />
      </g>
      <path className="draw" d="M76 70h18M146 70h18" stroke="var(--color-amber)" strokeWidth="1.4" />
      <path d="M90 66l4 4-4 4M160 66l4 4-4 4" stroke="var(--color-amber)" strokeWidth="1.4" />
    </svg>
  );
}
