// Renders the Open Graph cards (1200×630) for every page in both languages with a real
// browser, so Arabic shaping and the site fonts are exact. Output: public/og/*.png
//
// Usage: CHROME=/path/to/chrome node scripts/og.mjs   (ONLY=name-en,name-ar to render a subset)
// Needs puppeteer-core (NODE_PATH may point to an existing install).
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import os from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer-core");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const outDir = path.join(pub, "og");
mkdirSync(outDir, { recursive: true });

// Small content extraction straight from the TS sources (no build step needed).
const projectsSrc = readFileSync(path.join(root, "src/content/projects.ts"), "utf8");
const projects = [...projectsSrc.matchAll(/slug: "([^"]+)",\s*name: "([^"]+)",\s*kind: \{ en: "([^"]+)", ar: "([^"]+)" \},[\s\S]*?accent: "([^"]+)",[\s\S]*?tagline: \{\s*en: "([^"]+)",\s*ar: "([^"]+)",[\s\S]*?shots: \[\s*phone\("([^"]+)"/g)].map((m) => ({
  slug: m[1], name: m[2], kind: { en: m[3], ar: m[4] }, accent: m[5], tagline: { en: m[6], ar: m[7] }, shot: m[8],
}));

const base = pathToFileURL(pub + "/").href;
const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;600;700&family=JetBrains+Mono:wght@500&family=Amiri:wght@700&display=block" rel="stylesheet">`;

const css = (rtl) => `
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0c0b0a;color:#f2ede4;font-family:${rtl ? "'IBM Plex Sans Arabic'," : ""}'Inter Tight',sans-serif;overflow:hidden;position:relative}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(240,232,218,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(240,232,218,.07) 1px,transparent 1px);background-size:60px 60px;-webkit-mask-image:radial-gradient(80% 80% at 70% 40%,#000 30%,transparent 80%)}
.glow{position:absolute;inset:0;background:radial-gradient(50% 60% at 75% 50%,rgba(255,106,31,.18),transparent 70%)}
.text{position:absolute;top:70px;${rtl ? "right" : "left"}:72px;width:640px;display:flex;flex-direction:column;gap:22px}
.label{font-family:${rtl ? "'IBM Plex Sans Arabic'" : "'JetBrains Mono',monospace"};font-size:${rtl ? 22 : 17}px;letter-spacing:${rtl ? 0 : ".16em"};text-transform:${rtl ? "none" : "uppercase"};color:#aaa293;display:flex;align-items:center;gap:14px}
.label i{display:inline-block;width:40px;height:2px;background:#ff6a1f}
h1{font-size:${rtl ? 104 : 118}px;line-height:${rtl ? 1.12 : 0.9};letter-spacing:${rtl ? 0 : "-.045em"};font-weight:700}
h1 em{font-family:${rtl ? "'Amiri'" : "'Instrument Serif'"};font-style:${rtl ? "normal" : "italic"};font-weight:${rtl ? 700 : 400};color:#ff6a1f;display:block}
p{font-size:${rtl ? 30 : 30}px;line-height:1.35;color:#d8d1c4;max-width:600px}
.url{position:absolute;bottom:52px;${rtl ? "right" : "left"}:72px;font-family:'JetBrains Mono',monospace;font-size:18px;color:#716a5f;direction:ltr}
.mono{position:absolute;top:66px;${rtl ? "left" : "right"}:72px}
`;

const monogram = `<svg class="mono" width="62" height="58" viewBox="0 0 68 64" fill="none" stroke="#f2ede4" stroke-width="4" stroke-linecap="square"><path d="M8 14 20 31 32 14M20 31v19"/><path d="M55 19.5c-1.6-3.6-4.8-5.5-8.7-5.5-4.9 0-8.3 2.9-8.3 7.2 0 10.6 17.6 6.8 17.6 17.7 0 4.6-3.8 8.1-9 8.1-4.2 0-7.5-2.1-9.1-5.5"/><circle cx="63" cy="48" r="2.6" fill="#ff6a1f" stroke="none"/></svg>`;

function home(locale) {
  const rtl = locale === "ar";
  const CY = 62.99, RX = 48.91, RY = 35.06;
  const circle = `radial-gradient(ellipse ${RX}% ${RY}% at 50% ${CY}%, #000 99.2%, transparent 100%)`;
  return `<!doctype html><html lang="${locale}" dir="${rtl ? "rtl" : "ltr"}"><head><base href="${base}">${fonts}<style>${css(rtl)}
  .fig{position:absolute;${rtl ? "left" : "right"}:70px;bottom:-40px;width:430px;aspect-ratio:1104/1540}
  .disc{position:absolute;left:${50 - RX}%;top:${CY - RY}%;width:${RX * 2}%;height:${RY * 2}%;border-radius:50%;background:radial-gradient(circle at 50% 38%,#f08a4b 0%,#d8622a 16%,#8f3512 40%,#3b1608 68%,#160a05 100%);box-shadow:0 0 0 1px rgba(255,154,82,.35),inset 0 0 90px 10px rgba(0,0,0,.55)}
  .ring{position:absolute;left:${50 - RX * 1.25}%;top:${CY - RY * 1.25}%;width:${RX * 2.5}%;height:${RY * 2.5}%;border-radius:50%;border:1px solid rgba(240,232,218,.16)}
  .por{position:absolute;inset:0;-webkit-mask-image:${circle},linear-gradient(#000,#000);-webkit-mask-size:100% 100%,100% ${CY}%;-webkit-mask-repeat:no-repeat}
  .por img{width:100%;height:100%;filter:drop-shadow(0 0 1px rgba(255,214,176,.55))}
  </style></head><body><div class="grid"></div><div class="glow"></div>${monogram}
  <div class="text"><div class="label"><i></i>${rtl ? "مطور Flutter · محلل بيانات القيادة الذاتية" : "Flutter developer · AV data analyst"}</div>
  <h1>${rtl ? "يوسف<em>سيد</em>" : "Yousef<em>Sayed</em>"}</h1>
  <p>${rtl ? "أبني تطبيقات Flutter منظمة في طبقات واضحة، وأحلل بيانات الكاميرا وLiDAR والرادار." : "Clean, layered Flutter apps — and the camera, LiDAR and radar data self-driving cars learn from."}</p></div>
  <div class="url">yousef-sayed-hafeez.vercel.app/${locale}</div>
  <div class="fig"><div class="ring"></div><div class="disc"></div><div class="por"><img src="images/portrait/yousef-sayed.png"></div></div>
  </body></html>`;
}

function project(p, locale) {
  const rtl = locale === "ar";
  return `<!doctype html><html lang="${locale}" dir="${rtl ? "rtl" : "ltr"}"><head><base href="${base}">${fonts}<style>${css(rtl)}
  h1{font-size:${p.name.length > 20 ? 84 : 112}px;direction:ltr;text-align:${rtl ? "right" : "left"};unicode-bidi:plaintext}
  .glow{background:radial-gradient(50% 60% at ${rtl ? "25%" : "75%"} 55%,${p.accent}40,transparent 70%)}
  .phone{position:absolute;${rtl ? "left" : "right"}:110px;top:60px;width:250px;aspect-ratio:9/19.5;border-radius:36px;background:linear-gradient(#2e2c28,#151412);padding:9px;box-shadow:0 50px 100px -30px #000,inset 0 0 0 1px rgba(255,255,255,.08);transform:rotate(${rtl ? -6 : 6}deg)}
  .phone div{width:100%;height:100%;border-radius:28px;overflow:hidden;background:#000}
  .phone img{width:100%;height:100%;object-fit:cover;object-position:top}
  .url{font-family:${rtl ? "'IBM Plex Sans Arabic'" : "'JetBrains Mono',monospace"};direction:${rtl ? "rtl" : "ltr"}}
  </style></head><body><div class="grid"></div><div class="glow"></div>
  <div class="text"><div class="label"><i></i>${p.kind[locale]}</div><h1>${p.name}</h1><p>${p.tagline[locale]}</p></div>
  <div class="url">${rtl ? "دراسة حالة · يوسف سيد" : "Case study · Yousef Sayed"}</div>
  <div class="phone"><div><img src="${p.shot.replace(/^\//, "")}"></div></div>
  </body></html>`;
}

// "Other software projects": three real browser windows instead of a phone.
const showcaseSrc = readFileSync(path.join(root, "src/content/showcase.ts"), "utf8");
const pick = (re) => showcaseSrc.match(re);
const sc = {
  slug: pick(/slug: "([^"]+)",\s*name:/)[1],
  name: { en: pick(/name: \{ en: "(Other[^"]+)", ar: "([^"]+)" \}/)[1], ar: pick(/name: \{ en: "Other[^"]+", ar: "([^"]+)" \}/)[1] },
  kind: { en: pick(/kind: \{ en: "(Freelance[^"]+)", ar: "([^"]+)" \}/)[1], ar: pick(/kind: \{ en: "Freelance[^"]+", ar: "([^"]+)" \}/)[1] },
  tagline: { en: pick(/tagline: \{\s*en: "([^"]+)",\s*ar: "([^"]+)",/)[1], ar: pick(/tagline: \{\s*en: "[^"]+",\s*ar: "([^"]+)",/)[1] },
};
function showcaseCard(locale) {
  const rtl = locale === "ar";
  const side = rtl ? "left" : "right";
  const win = (id, host, x, y, r, s, z) => `<div class="win" style="${side}:${x}px;top:${y}px;transform:rotate(${rtl ? -r : r}deg) scale(${s});z-index:${z}"><div class="bar"><i></i><i></i><i></i><span>${host}</span></div><img src="images/web/${id}.webp"></div>`;
  return `<!doctype html><html lang="${locale}" dir="${rtl ? "rtl" : "ltr"}"><head><base href="${base}">${fonts}<style>${css(rtl)}
  .text{width:560px}
  h1{font-size:${rtl ? 96 : 100}px}
  .glow{background:radial-gradient(50% 60% at ${rtl ? "25%" : "75%"} 55%,rgba(255,106,31,.22),transparent 70%)}
  .win{position:absolute;width:470px;border-radius:14px;overflow:hidden;background:#161513;box-shadow:0 50px 90px -30px #000,inset 0 0 0 1px rgba(255,255,255,.09);transform-origin:50% 60%}
  .bar{height:26px;display:flex;align-items:center;gap:6px;padding:0 12px;background:#1d1c19;direction:ltr}
  .bar i{width:8px;height:8px;border-radius:50%;background:#ff5f57}.bar i:nth-child(2){background:#febc2e}.bar i:nth-child(3){background:#28c840}
  .bar span{margin:0 auto;font:500 11px 'JetBrains Mono',monospace;color:#aaa293;background:rgba(255,255,255,.06);padding:2px 10px;border-radius:5px}
  .win img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
  .url{font-family:${rtl ? "'IBM Plex Sans Arabic'" : "'JetBrains Mono',monospace"};direction:${rtl ? "rtl" : "ltr"}}
  </style></head><body><div class="grid"></div><div class="glow"></div>
  <div class="text"><div class="label"><i></i>${sc.kind[locale]}</div><h1>${sc.name[locale]}</h1><p>${sc.tagline[locale]}</p></div>
  <div class="url">${rtl ? "دراسة حالة · يوسف سيد" : "Case study · Yousef Sayed"}</div>
  ${win("matn", "official-matn.vercel.app", 175, 64, -6.5, 0.86, 1)}
  ${win("sh-amr-ahmed", "sh-amr-ahmed.vercel.app", 20, 40, 5.5, 0.86, 2)}
  ${win("tohfa", "tohfa-shop.vercel.app", 80, 250, -2.2, 1, 3)}
  </body></html>`;
}

const only = process.env.ONLY ? new Set(process.env.ONLY.split(",")) : null;

const browser = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true, args: ["--allow-file-access-from-files"] });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
const jobs = [];
for (const locale of ["en", "ar"]) {
  jobs.push([`home-${locale}`, home(locale)]);
  jobs.push([`${sc.slug}-${locale}`, showcaseCard(locale)]);
  for (const p of projects) jobs.push([`${p.slug}-${locale}`, project(p, locale)]);
}
const tmp = mkdtempSync(path.join(os.tmpdir(), "og-"));
for (const [name, html] of jobs) {
  if (only && !only.has(name)) continue;
  const file = path.join(tmp, `${name}.html`);
  writeFileSync(file, html);
  await page.goto(pathToFileURL(file).href, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(outDir, `${name}.png`), type: "png" });
  console.log("og", name);
}
await browser.close();
