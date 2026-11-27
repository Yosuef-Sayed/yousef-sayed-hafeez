import type { ReactNode } from "react";

/** A drawn phone frame (no stock mockup): bezel, island, side keys. Children fill the screen. */
export default function Phone({ children, className = "", glow }: { children: ReactNode; className?: string; glow?: string }) {
  return (
    <div className={`relative aspect-[9/19.5] ${className}`}>
      {glow ? <div className="pointer-events-none absolute -inset-[30%] -z-10 rounded-full opacity-70 blur-3xl transition-[background] duration-700" style={{ background: `radial-gradient(circle, ${glow}55, transparent 65%)` }} /> : null}
      <span className="absolute -start-[3px] top-[18%] h-[6%] w-[3px] rounded-s-sm bg-[#2a2824]" />
      <span className="absolute -start-[3px] top-[27%] h-[9%] w-[3px] rounded-s-sm bg-[#2a2824]" />
      <span className="absolute -end-[3px] top-[22%] h-[12%] w-[3px] rounded-e-sm bg-[#2a2824]" />
      <div className="absolute inset-0 rounded-[13%/6%] bg-gradient-to-b from-[#2e2c28] to-[#151412] p-[3.2%] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.8),inset_0_0_0_1px_rgb(255_255_255/0.08)]">
        <div className="relative size-full overflow-hidden rounded-[10.5%/4.9%] bg-black">
          {children}
          <span className="pointer-events-none absolute start-1/2 top-[1.6%] z-10 h-[3.4%] w-[30%] -translate-x-1/2 rounded-full bg-black rtl:translate-x-1/2" />
          <span className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-gradient-to-br from-white/10 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}
