import type { SVGProps } from "react";
import { BRANDS, type BrandKey } from "@/assets/icons/brands";

/* Custom UI icon set: 24px grid, 1.5px stroke, square caps — drawn for this site.
   Icons marked `directional` flip in RTL through the .flip-rtl class. */

const PATHS = {
  arrow: "M4 12h15M13 6l6 6-6 6",
  arrowUpRight: "M7 17 17 7M8.5 7H17v8.5",
  arrowDown: "M12 4v15M6 13l6 6 6-6",
  arrowUp: "M12 20V5M6 11l6-6 6 6",
  download: "M12 3.5v12M6.5 10l5.5 5.5 5.5-5.5M4.5 20.5h15",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  check: "M4.5 12.5 9.5 17.5 19.5 6.5",
  copy: "M9 9h10.5v10.5H9zM15 9V4.5H4.5V15H9",
  shield: "M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5",
  link: "M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2",
  expand: "M4.5 9.5v-5h5M19.5 9.5v-5h-5M4.5 14.5v5h5M19.5 14.5v5h-5",
  chevron: "M9 5.5 15.5 12 9 18.5",
  menu: "M3.5 8h17M3.5 16h17",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.5 12h17M12 3c2.6 2.6 3.8 5.6 3.8 9S14.6 18.4 12 21c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z",
  zoomIn: "M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20.5 20.5l-5-5M10.5 7.5v6M7.5 10.5h6",
  zoomOut: "M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20.5 20.5l-5-5M7.5 10.5h6",
  reset: "M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4",
  mail: "M3.5 5.5h17v13h-17zM3.5 6l8.5 7 8.5-7",
  pin: "M12 21s-6.5-6-6.5-11a6.5 6.5 0 1 1 13 0c0 5-6.5 11-6.5 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2",
  file: "M6 3h8l4.5 4.5V21H6zM14 3v4.5h4.5M9 13h6M9 16.5h6",
  github: "M9 19c-4 1.3-4-2-5.5-2.5M15 21v-3.3a3 3 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.5 11.5 0 0 0-6 0C7 2.8 6 3.1 6 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.6 9.5c0 4.6 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.2V21",
  play: "M7 4.5v15l12-7.5z",
  sparkle: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18",
  heart: "M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z",
  browser: "M3.5 5h17v14h-17zM3.5 9h17M6.5 7h.01M9 7h.01",
} as const;

export type IconName = keyof typeof PATHS;
const DIRECTIONAL: IconName[] = ["arrow", "chevron"];

export function Icon({ name, size = 20, className = "", ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  const flip = DIRECTIONAL.includes(name) ? " flip-rtl" : "";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      className={className + flip}
      {...rest}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Genuine brand marks (simple-icons, CC0). Never mirrored. */
export function Brand({ name, size = 20, className = "", colored = false }: { name: BrandKey; size?: number; className?: string; colored?: boolean }) {
  const b = BRANDS[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} fill={colored ? b.hex : "currentColor"}>
      <path d={b.path} />
    </svg>
  );
}
