import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/i18n/config";
import { projects } from "@/content/projects";
import { showcase } from "@/content/showcase";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", `/work/${showcase.slug}`, ...projects.map((p) => `/work/${p.slug}`)];
  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date("2026-11-27"),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    })),
  );
}
