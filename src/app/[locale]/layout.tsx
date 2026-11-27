import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVars } from "../fonts";
import { LOCALES, SITE_URL, dirOf, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { profile, socials } from "@/content/profile";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Animator from "@/components/motion/Animator";
import Cursor from "@/components/motion/Cursor";
import Curtain from "@/components/motion/Curtain";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollRuler from "@/components/layout/ScrollRuler";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0c0b0a",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.title, template: `%s — ${profile.name[locale]}` },
    description: dict.meta.description,
    applicationName: profile.name[locale],
    authors: [{ name: profile.fullName.en, url: SITE_URL }],
    creator: profile.fullName.en,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: profile.name[locale],
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${locale}`,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_EG"],
      images: [{ url: `/og/home-${locale}.png`, width: 1200, height: 630, alt: dict.meta.title }],
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description, images: [`/og/home-${locale}.png`] },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName[locale],
    alternateName: profile.name[locale],
    jobTitle: profile.roles[locale][0],
    url: `${SITE_URL}/${locale}`,
    image: `${SITE_URL}${profile.portrait.src}`,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: locale === "ar" ? "الجيزة" : "Giza", addressCountry: "EG" },
    alumniOf: [{ "@type": "EducationalOrganization", name: "I-TECH School for Applied Technology" }],
    affiliation: { "@type": "CollegeOrUniversity", name: "New Cairo Technological University" },
    knowsLanguage: ["ar", "en"],
    sameAs: socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
  };

  return (
    <html lang={locale} dir={dirOf(locale)} className={fontVars} suppressHydrationWarning>
      <head>
        <script
          // mark JS early so reveal styles apply before first paint (content stays visible without JS)
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="bg-ink text-fg">
        <Curtain label={dict.loader.label} locale={locale} />
        <SmoothScroll />
        <Animator />
        <Cursor />
        <Header locale={locale} dict={dict} cv={profile.cv[locale]} />
        <ScrollRuler dict={dict} />
        <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
