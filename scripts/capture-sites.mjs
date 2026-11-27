/**
 * Captures the real landing pages of the web projects shown in the
 * "Other software projects" showcase.
 *
 *   CHROME=/path/to/chrome node scripts/capture-sites.mjs
 *
 * Needs `puppeteer-core` and `sharp` (sharp ships with Next.js).
 * Output: public/images/web/<slug>.webp (+ <slug>-mobile.webp)
 */
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer-core"); // resolved via NODE_PATH if not installed locally
const sharp = require("sharp");
const OUT = path.resolve("public/images/web");
const SITES = [
  { slug: "tohfa", url: "https://tohfa-shop.vercel.app/" },
  { slug: "matn", url: "https://official-matn.vercel.app/" },
  { slug: "sh-amr-ahmed", url: "https://sh-amr-ahmed.vercel.app/" },
];
const VIEWPORTS = [
  { suffix: "", width: 1440, height: 900, mobile: false, out: 1600 },
  { suffix: "-mobile", width: 390, height: 844, mobile: true, out: 780 },
];

await mkdir(OUT, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true, args: ["--hide-scrollbars"] });
try {
  for (const site of SITES) {
    for (const vp of VIEWPORTS) {
      const page = await browser.newPage();
      await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 2, isMobile: vp.mobile, hasTouch: vp.mobile });
      await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
      await page.goto(site.url, { waitUntil: "networkidle0", timeout: 60000 });
      await page.evaluate(() => document.fonts?.ready);
      await new Promise((r) => setTimeout(r, 2500)); // let entrance animations settle
      const png = await page.screenshot({ type: "png" });
      const file = path.join(OUT, `${site.slug}${vp.suffix}.webp`);
      await sharp(png).resize({ width: vp.out }).webp({ quality: 86 }).toFile(file);
      console.log("✓", file);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
