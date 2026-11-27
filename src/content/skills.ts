import type { L } from "@/i18n/config";
import type { BrandKey } from "@/assets/icons/brands";

/**
 * Evidence nodes: where a skill was actually used. A skill with no evidence
 * stays on the map but draws no lines — nothing is invented to fill the gap.
 */
export type EvidenceId =
  | "tohfa" | "matn" | "sh-amr-ahmed"
  | "quran-ayah-detector" | "edutech" | "turing-registration" | "feather" | "gdg-cic-platform" | "note-it" | "ibwallet"
  | "bookly" | "meeg" | "athathi" | "cls" | "itech" | "nctu" | "gdg-teaching";

export const evidence: Record<EvidenceId, { label: L; kind: "project" | "role" | "learning"; href?: string }> = {
  tohfa: { label: { en: "Tohfa (web)", ar: "تُحفة (ويب)" }, kind: "project", href: "work/other-software-projects#tohfa" },
  matn: { label: { en: "Matn (web)", ar: "مَتْن (ويب)" }, kind: "project", href: "work/other-software-projects#matn" },
  "sh-amr-ahmed": { label: { en: "Sheikh Amr Ahmed (web)", ar: "الشيخ عمرو أحمد (ويب)" }, kind: "project", href: "work/other-software-projects#sh-amr-ahmed" },
  "quran-ayah-detector": { label: { en: "Quran Ayah Detector", ar: "Quran Ayah Detector" }, kind: "project", href: "work/quran-ayah-detector" },
  edutech: { label: { en: "EduTech", ar: "EduTech" }, kind: "project", href: "work/edutech" },
  "turing-registration": { label: { en: "Turing Registration", ar: "Turing Registration" }, kind: "project", href: "work/turing-registration" },
  feather: { label: { en: "Feather", ar: "Feather" }, kind: "project", href: "work/feather" },
  "gdg-cic-platform": { label: { en: "GDG CIC Platform", ar: "GDG CIC Platform" }, kind: "project", href: "work/gdg-cic-platform" },
  "note-it": { label: { en: "Note It!", ar: "Note It!" }, kind: "project", href: "work/note-it" },
  ibwallet: { label: { en: "IBWallet review", ar: "مراجعة IBWallet" }, kind: "project", href: "work/ibwallet" },
  bookly: { label: { en: "bookly_app", ar: "bookly_app" }, kind: "project" },
  meeg: { label: { en: "MEEG – METI", ar: "MEEG – METI" }, kind: "role" },
  athathi: { label: { en: "ATHATHI", ar: "ATHATHI" }, kind: "role" },
  "gdg-teaching": { label: { en: "GDG teaching", ar: "التدريس في GDG" }, kind: "role" },
  cls: { label: { en: "CLS diploma", ar: "دبلومة CLS" }, kind: "learning" },
  itech: { label: { en: "I-TECH school", ar: "مدرسة I-TECH" }, kind: "learning" },
  nctu: { label: { en: "University courses", ar: "مواد الجامعة" }, kind: "learning" },
};

export type Skill = { name: string; label?: L; brand?: BrandKey; evidence: EvidenceId[] };
export type SkillGroup = { id: string; title: L; skills: Skill[] };

const FLUTTER_APPS: EvidenceId[] = ["quran-ayah-detector", "edutech", "turing-registration", "feather", "gdg-cic-platform", "note-it", "athathi"];
/** The freelance websites (package.json / source of each repository). */
const WEB: EvidenceId[] = ["tohfa", "matn", "sh-amr-ahmed"];
const WEB_TS: EvidenceId[] = ["tohfa", "matn"];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: { en: "Programming Languages", ar: "لغات البرمجة" },
    skills: [
      { name: "Dart", brand: "dart", evidence: [...FLUTTER_APPS, "bookly"] },
      { name: "Java", brand: "openjdk", evidence: ["itech", "nctu"] },
      { name: "Python", brand: "python", evidence: ["cls"] },
      { name: "TypeScript", brand: "typescript", evidence: WEB_TS },
      { name: "JavaScript", brand: "javascript", evidence: ["sh-amr-ahmed"] },
      { name: "C++", brand: "cplusplus", evidence: [] },
    ],
  },
  {
    id: "mobile",
    title: { en: "Mobile Development", ar: "تطوير تطبيقات الموبايل" },
    skills: [
      { name: "Flutter", brand: "flutter", evidence: [...FLUTTER_APPS, "bookly", "gdg-teaching", "itech"] },
      { name: "Bloc/Cubit", evidence: ["bookly"] },
      { name: "Provider", evidence: ["feather", "turing-registration"] },
      { name: "GetX", evidence: ["gdg-cic-platform"] },
      { name: "GoRouter", evidence: ["edutech", "feather", "turing-registration", "bookly"] },
      { name: "Localization", label: { en: "Localization", ar: "التوطين (Localization)" }, evidence: ["edutech", "tohfa"] },
      { name: "pub.dev", label: { en: "Package publishing (pub.dev)", ar: "نشر الحزم (pub.dev)" }, brand: "dart", evidence: ["quran-ayah-detector"] },
    ],
  },
  {
    id: "web",
    title: { en: "Web Development", ar: "تطوير الويب" },
    skills: [
      { name: "React", brand: "react", evidence: WEB },
      { name: "Vite", brand: "vite", evidence: WEB },
      { name: "Tailwind CSS", brand: "tailwindcss", evidence: WEB_TS },
      { name: "React Router", brand: "reactrouter", evidence: WEB_TS },
      { name: "shadcn/ui · Radix UI", brand: "radixui", evidence: ["tohfa"] },
      { name: "Zustand", evidence: ["tohfa"] },
      { name: "Framer Motion", evidence: ["tohfa"] },
      { name: "i18next", brand: "i18next", evidence: ["tohfa"] },
      { name: "Recharts", evidence: ["tohfa"] },
      { name: "Tesseract.js", label: { en: "OCR (Tesseract.js)", ar: "التعرف على النصوص OCR ‏(Tesseract.js)" }, evidence: WEB_TS },
    ],
  },
  {
    id: "engineering",
    title: { en: "Software Engineering & Tools", ar: "هندسة البرمجيات والأدوات" },
    skills: [
      { name: "OOP", evidence: ["itech", "nctu"] },
      { name: "SOLID", label: { en: "SOLID principles", ar: "مبادئ SOLID" }, evidence: [] },
      { name: "Clean Architecture", evidence: ["feather", "bookly"] },
      { name: "MVVM", evidence: ["turing-registration"] },
      { name: "MVC", evidence: ["gdg-cic-platform"] },
      { name: "Git", brand: "git", evidence: ["quran-ayah-detector", "edutech", "turing-registration", "feather", "bookly", ...WEB] },
      { name: "GitHub", brand: "github", evidence: ["quran-ayah-detector", "edutech", "turing-registration", "feather", "note-it", "bookly", ...WEB] },
      { name: "Vercel", brand: "vercel", label: { en: "Vercel (deployment)", ar: "Vercel (النشر)" }, evidence: WEB },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend & Cloud Services", ar: "الواجهات الخلفية والخدمات السحابية" },
    skills: [
      { name: "Supabase", brand: "supabase", evidence: ["edutech", "note-it", ...WEB_TS] },
      { name: "Firebase", brand: "firebase", evidence: ["gdg-cic-platform"] },
      { name: "REST APIs", evidence: ["turing-registration", "feather", "bookly", "sh-amr-ahmed"] },
      { name: "YouTube Data API", brand: "youtube", evidence: ["sh-amr-ahmed"] },
    ],
  },
  {
    id: "data",
    title: { en: "Databases & Query Languages", ar: "قواعد البيانات ولغات الاستعلام" },
    skills: [
      { name: "SQL", evidence: ["itech", "tohfa"] },
      { name: "SQLite", brand: "sqlite", evidence: ["note-it"] },
      { name: "MySQL", brand: "mysql", evidence: ["itech"] },
      { name: "PostgreSQL", label: { en: "PostgreSQL (via Supabase)", ar: "PostgreSQL (عبر Supabase)" }, brand: "postgresql", evidence: ["edutech", ...WEB_TS] },
    ],
  },
  {
    id: "ai",
    title: { en: "AI & Data", ar: "الذكاء الاصطناعي والبيانات" },
    skills: [
      { name: "Pandas", brand: "pandas", evidence: ["cls"] },
      { name: "Matplotlib", evidence: ["cls"] },
      { name: "Seaborn", evidence: [] },
      { name: "Scikit-learn", brand: "scikitlearn", evidence: ["cls"] },
      { name: "ML fundamentals", label: { en: "Machine Learning Fundamentals", ar: "أساسيات تعلم الآلة" }, evidence: ["cls", "itech"] },
      { name: "Gemini API", label: { en: "LLM Integration (Gemini API)", ar: "دمج النماذج اللغوية (Gemini API)" }, brand: "gemini", evidence: ["edutech"] },
      { name: "Prompt Engineering", label: { en: "Prompt Engineering", ar: "هندسة الأوامر (Prompt Engineering)" }, evidence: ["edutech"] },
      { name: "AV data", label: { en: "Autonomous-Vehicle Data Analysis", ar: "تحليل بيانات المركبات ذاتية القيادة" }, evidence: ["meeg"] },
    ],
  },
];
