# Yousef Sayed — Portfolio

Bilingual (English / Arabic, full RTL) portfolio built from scratch.
Content source of truth: the CV in `../CV`, the verified facts and the public GitHub repositories.

## Stack

- **Next.js 16** (App Router, static generation for every page) + **TypeScript**
- **Tailwind CSS 4** with design tokens in `src/app/globals.css`
- **GSAP + ScrollTrigger** for choreography, **Lenis** for smooth scrolling
- **lottie-web (light)** for three original animations, loaded only when shown
- **Web3Forms** (+ hCaptcha, honeypot) for the contact form

## Routes

| Path | What |
|---|---|
| `/` | Redirects to the last chosen language (cookie `ys-locale`), else English |
| `/en`, `/ar` | Home: hero, about, experience, work, skills, education, leadership, certificates, contact |
| `/en/work/other-software-projects` (+ `/ar`) | The grouped freelance web projects (Tohfa, Matn, Sheikh Amr Ahmed) |
| `/en/work/[slug]`, `/ar/work/[slug]` | Flutter case studies (7) |
| `/sitemap.xml`, `/robots.txt` | SEO, with `hreflang` alternates |

## Edit the content

All text lives in data files, never in components:

- `src/content/profile.ts` — name, roles, contacts, social links
- `src/content/experience.ts`, `leadership.ts`, `education.ts`
- `src/content/projects.ts` — Flutter case studies (features, architecture layers, challenges, results, screenshots)
- `src/content/showcase.ts` — the grouped "Other software projects" entry and its three websites (facts from each repo)
- `src/content/certificates.ts` — credentials, IDs, verification vs. source links
- `src/content/skills.ts` — skills and the evidence each one links to
- `src/i18n/dictionary.ts` — every UI string in English and Arabic

Every visible string is `{ en, ar }`. Dates are `"YYYY-MM"` and are formatted per language in `src/i18n/format.ts`.

## Assets

- `scripts/prepare-assets.py` — copies images from `../METADATA`, cleans the portrait cut-out edge
  (no facial edits), blurs attendee data in the Turing screenshot, copies the CV PDFs.
- `scripts/gen-brand-icons.mjs` — extracts the brand marks used on the site (simple-icons, CC0).
- `scripts/gen-lottie.mjs` — generates the original Lottie files in `src/assets/animations/`.
- `scripts/og.mjs` — renders the 18 Open Graph cards in `public/og/` with a real browser
  (`CHROME=/path/to/chrome node scripts/og.mjs`, needs `puppeteer-core`; `ONLY=name-en,name-ar` for a subset).
- `scripts/capture-sites.mjs` — captures the real landing pages of the three websites (desktop 1440×900 and
  mobile 390×844, at 2×) into `public/images/web/` (`CHROME=/path/to/chrome node scripts/capture-sites.mjs`).

## Run

```bash
npm install
cp .env.example .env.local   # then fill in the Web3Forms key
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Contact form (Web3Forms) — one-time setup

1. Go to https://web3forms.com → **Create your form**, pass the human check, enter
   `yousef.sayed.hafeez@gmail.com`. The access key arrives by e-mail.
2. In the Web3Forms dashboard, open the form and choose **hCaptcha** as the spam protection.
3. Put the key in `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (`.env.local` and Vercel), then redeploy.
4. Send a test message from the live site and check the inbox.

Until the key is set, the form validates input and then tells the visitor to e-mail directly — it never
shows a fake success. The key is public by design (it can only send mail to the owner's inbox).
hCaptcha shows a "localhost" warning in development; that is expected.

## Deploy (Vercel)

1. Push this folder to a Git repository and import it in Vercel.
   If the repository root is the parent folder, set **Root Directory** to `portfolio`.
2. Add the environment variables from `.env.example`.
3. To keep the old address, attach the domain `yousef-sayed-hafeez.vercel.app` to this project
   (remove it from the old project first). `public/google72f461f2f80133fa.html` keeps the
   Google Search Console verification for that domain.
