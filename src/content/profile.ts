import type { L } from "@/i18n/config";
import type { BrandKey } from "@/assets/icons/brands";

/* Source of truth: CV (Nov 2026) > user-confirmed facts > public repositories. */

export const profile = {
  name: { en: "Yousef Sayed", ar: "يوسف سيد" } satisfies L,
  fullName: { en: "Yousef Sayed Abdelhafeez Ahmed Ali", ar: "يوسف سيد عبدالحفيظ أحمد علي" } satisfies L,
  initials: "YS",
  headline: {
    en: "Flutter Developer · Software Engineering Student · AI & Digital Transformation",
    ar: "مطور Flutter · طالب هندسة برمجيات · الذكاء الاصطناعي والتحول الرقمي",
  } satisfies L,
  roles: {
    en: ["Flutter Developer", "Software Engineering Student", "Autonomous Vehicles Data Analyst"],
    ar: ["مطور Flutter", "طالب هندسة برمجيات", "محلل بيانات المركبات ذاتية القيادة"],
  },
  location: { en: "Faisal, Giza, Egypt", ar: "فيصل، الجيزة، مصر" } satisfies L,
  email: "yousef.sayed.hafeez@gmail.com",
  phone: "+20 1080732653",
  currently: {
    en: "Autonomous Vehicles Data Analyst at MEEG – METI",
    ar: "محلل بيانات المركبات ذاتية القيادة في MEEG – METI",
  } satisfies L,
  availability: {
    en: "Open to part-time, freelance and remote work",
    ar: "متاح للعمل بدوام جزئي، والعمل الحر، والعمل عن بُعد",
  } satisfies L,
  cv: { en: "/cv/Yousef-Sayed-CV-EN.pdf", ar: "/cv/Yousef-Sayed-CV-AR.pdf" } satisfies L,
  portrait: { src: "/images/portrait/yousef-sayed.png", width: 1104, height: 1540 },
  timezone: "Africa/Cairo",
  languages: [
    { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
    { name: { en: "English", ar: "الإنجليزية" }, level: { en: "B1 · Intermediate", ar: "B1 · متوسط" } },
  ],
};

export type Social = {
  id: string;
  brand: BrandKey;
  label: L;
  handle: string;
  href: string;
  /** The handle is Latin text (URL, number, e-mail) and must stay LTR inside Arabic. */
};

export const socials: Social[] = [
  { id: "linkedin", brand: "linkedin", label: { en: "LinkedIn", ar: "لينكدإن" }, handle: "in/yosf-s-hafeez", href: "https://www.linkedin.com/in/yosf-s-hafeez/" },
  { id: "github", brand: "github", label: { en: "GitHub", ar: "جيت هب" }, handle: "Yosuef-Sayed", href: "https://github.com/Yosuef-Sayed" },
  { id: "email", brand: "gmail", label: { en: "Email", ar: "البريد الإلكتروني" }, handle: "yousef.sayed.hafeez@gmail.com", href: "mailto:yousef.sayed.hafeez@gmail.com" },
  { id: "pubdev", brand: "dart", label: { en: "pub.dev package", ar: "حزمتي على pub.dev" }, handle: "quran_pages_with_ayah_detector", href: "https://pub.dev/packages/quran_pages_with_ayah_detector" },
  { id: "whatsapp", brand: "whatsapp", label: { en: "WhatsApp", ar: "واتساب" }, handle: "+20 108 073 2653", href: "https://wa.me/201080732653" },
  { id: "linktree", brand: "linktree", label: { en: "Linktree", ar: "لينكتري" }, handle: "yosf_s_hafeez", href: "https://linktr.ee/yosf_s_hafeez" },
];
