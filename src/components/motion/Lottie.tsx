"use client";

import { useEffect, useRef } from "react";
import { reducedMotion } from "@/lib/motion";

/**
 * Minimal Lottie player: loads the light SVG renderer on demand (only when an
 * animation is actually shown). With reduced motion it shows the final frame.
 */
export default function Lottie({ data, loop = false, className = "", label }: { data: object; loop?: boolean; className?: string; label?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let anim: { destroy: () => void; goToAndStop: (v: number, f: boolean) => void; totalFrames: number } | null = null;
    let cancelled = false;
    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (cancelled || !box.current) return;
      const still = reducedMotion();
      anim = lottie.loadAnimation({ container: box.current, renderer: "svg", loop: still ? false : loop, autoplay: !still, animationData: data });
      if (still) anim.goToAndStop(anim.totalFrames - 1, true);
    });
    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, [data, loop]);

  return <div ref={box} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} />;
}
