import type { L, LList } from "@/i18n/config";

/**
 * "Other software projects": freelance websites shown as ONE entry in the work list.
 * Every line below comes from the projects' own repositories (README, package.json,
 * source) or from the live sites. Nothing about clients or results is assumed.
 */

export type WebSite = {
  id: "tohfa" | "matn" | "sh-amr-ahmed";
  name: L;
  url: string;
  host: string;
  kind: L;
  start: string;
  end?: string;
  accent: string;
  shot: { src: string; w: number; h: number };
  mobile: { src: string; w: number; h: number };
  summary: L;
  features: LList;
  /** Interface languages of the site itself. */
  languages: L;
  stack: string[];
};

const desktop = (id: string) => ({ src: `/images/web/${id}.webp`, w: 1600, h: 1000 });
const mobile = (id: string) => ({ src: `/images/web/${id}-mobile.webp`, w: 780, h: 1688 });

export const sites: WebSite[] = [
  {
    id: "tohfa",
    name: { en: "Tohfa", ar: "تُحفة" },
    url: "https://tohfa-shop.vercel.app/",
    host: "tohfa-shop.vercel.app",
    kind: { en: "E-commerce store + admin dashboard", ar: "متجر إلكتروني + لوحة تحكم" },
    start: "2026-06",
    end: "2026-09",
    accent: "#C9A24A",
    shot: desktop("tohfa"),
    mobile: mobile("tohfa"),
    summary: {
      en: "A bilingual online store for Islamic prayer beads (misbaha). Customers browse the catalog, keep a wishlist, check out as guests or with an account, and pay by wallet transfer with a receipt upload. A separate dashboard runs orders, products, customers, coupons and store settings.",
      ar: "متجر إلكتروني بلغتين للسُّبَح. يتصفح العميل المنتجات، ويحفظ قائمة مفضلة، ويطلب كضيف أو بحساب، ويدفع بالتحويل عبر المحافظ مع رفع إيصال الدفع. وتدير لوحة تحكم منفصلة الطلبات والمنتجات والعملاء والكوبونات وإعدادات المتجر.",
    },
    features: {
      en: [
        "Arabic (RTL, default) and English, with dark and light themes.",
        "Catalog with filters, search, sorting and a gallery for each product.",
        "Customer accounts: order history, saved addresses and a synced wishlist; guest checkout too.",
        "Payment by Vodafone Cash or InstaPay with a required receipt upload and an optional OCR check of the amount.",
        "Coupons, gift wrapping, personal notes, pre-orders and email verification with a 6-digit code.",
        "Admin dashboard: KPI cards, revenue and order charts, order approval, product uploads, customer CSV export.",
      ],
      ar: [
        "العربية (من اليمين لليسار، وهي الافتراضية) والإنجليزية، مع وضعين داكن وفاتح.",
        "كتالوج بفلاتر وبحث وترتيب ومعرض صور لكل منتج.",
        "حسابات للعملاء: سجل الطلبات والعناوين المحفوظة وقائمة مفضلة متزامنة، مع إمكانية الطلب كضيف.",
        "الدفع عبر فودافون كاش أو إنستاباي مع رفع إيصال إلزامي وتحقق اختياري من المبلغ بتقنية OCR.",
        "كوبونات خصم، وتغليف هدايا، وملاحظات شخصية، وطلب مسبق، وتأكيد البريد برمز من 6 أرقام.",
        "لوحة تحكم: بطاقات مؤشرات، ورسوم بيانية للإيرادات والطلبات، واعتماد الطلبات، ورفع المنتجات، وتصدير العملاء بصيغة CSV.",
      ],
    },
    languages: { en: "Arabic · English", ar: "العربية · الإنجليزية" },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Radix UI", "Supabase", "Zustand", "React Router", "i18next", "Framer Motion", "Recharts", "Tesseract.js"],
  },
  {
    id: "matn",
    name: { en: "Matn", ar: "مَتْن" },
    url: "https://official-matn.vercel.app/",
    host: "official-matn.vercel.app",
    kind: { en: "E-commerce store", ar: "متجر إلكتروني" },
    start: "2026-07",
    end: "2026-08",
    accent: "#2E7D5B",
    shot: desktop("matn"),
    mobile: mobile("matn"),
    summary: {
      en: "An Arabic store for Islamic supplies: Mushafs, prayer mats, prayer beads and gift boxes. Besides regular orders, it has a dedicated page for mosques, Quran schools and charities to ask for special prices and bulk supply.",
      ar: "متجر عربي للمستلزمات الإسلامية: مصاحف ومصليات وسُبَح وبوكسات هدايا. وإلى جانب الطلبات العادية، فيه صفحة مخصصة للمساجد ودور التحفيظ والجمعيات لطلب أسعار خاصة وتوريد بالجملة.",
    },
    features: {
      en: [
        "Catalog, product pages, cart and a checkout with saved addresses.",
        "Cash on delivery, or a wallet/bank transfer with a receipt upload checked by OCR.",
        "Accounts with email verification, orders, order details, addresses and a wishlist.",
        "Institutions page: special pricing and bulk-supply requests for mosques, Quran schools and charities.",
        "Hijri date in the top bar, a contact form and a mobile tab bar.",
      ],
      ar: [
        "كتالوج وصفحات منتجات وسلة مشتريات وإتمام طلب بعناوين محفوظة.",
        "الدفع عند الاستلام، أو التحويل عبر المحافظ أو البنك مع رفع إيصال يُتحقق منه بتقنية OCR.",
        "حسابات مع تأكيد البريد، والطلبات وتفاصيلها، والعناوين، وقائمة مفضلة.",
        "صفحة للجهات: أسعار خاصة وطلبات توريد بالجملة للمساجد ودور التحفيظ والجمعيات.",
        "التاريخ الهجري في الشريط العلوي، ونموذج تواصل، وشريط تنقل للموبايل.",
      ],
    },
    languages: { en: "Arabic", ar: "العربية" },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "React Router", "Tesseract.js"],
  },
  {
    id: "sh-amr-ahmed",
    name: { en: "Sheikh Amr Ahmed", ar: "الشيخ عمرو أحمد" },
    url: "https://sh-amr-ahmed.vercel.app/",
    host: "sh-amr-ahmed.vercel.app",
    kind: { en: "Personal website", ar: "موقع شخصي" },
    start: "2026-04",
    accent: "#3F8F5A",
    shot: desktop("sh-amr-ahmed"),
    mobile: mobile("sh-amr-ahmed"),
    summary: {
      en: "The personal website of a preacher who teaches in mosques, on TV and on social media. It gathers all his channels in one place, loads his latest lectures straight from YouTube, and adds a digital tasbih and daily adhkar for visitors.",
      ar: "الموقع الشخصي لداعية يقدّم دروسه في المساجد وعلى التلفاز ووسائل التواصل الاجتماعي. يجمع كل قنواته في مكان واحد، ويعرض أحدث محاضراته مباشرة من YouTube، ويضيف للزوار مسبحة إلكترونية والأذكار اليومية.",
    },
    features: {
      en: [
        "Links to every channel: Facebook, YouTube, Telegram, WhatsApp channel, TikTok, Threads, Kwai, X and phone.",
        "Latest lectures and playlists loaded live with the YouTube Data API, with paging.",
        "A digital tasbih counter that remembers progress in the browser.",
        "Morning and evening adhkar with their repetition counts; visitors tick off what they finished and it is saved locally.",
        "His weekly TV program highlighted in the hero.",
      ],
      ar: [
        "روابط لكل القنوات: فيسبوك ويوتيوب وتيليجرام وقناة واتساب وتيك توك وثريدز وكواي وإكس والهاتف.",
        "أحدث المحاضرات وقوائم التشغيل تُحمّل مباشرة عبر YouTube Data API مع التنقل بين الصفحات.",
        "مسبحة إلكترونية تحفظ العدّ في المتصفح.",
        "أذكار الصباح والمساء مع عدد مرات كل ذكر، ويحدد الزائر ما أتمّه فيُحفظ ذلك محليًا.",
        "إبراز برنامجه التلفزيوني الأسبوعي في الواجهة.",
      ],
    },
    languages: { en: "Arabic", ar: "العربية" },
    stack: ["React", "JavaScript", "Vite", "YouTube Data API", "CSS"],
  },
];

export const showcase = {
  slug: "other-software-projects",
  name: { en: "Other Software Projects", ar: "مشاريع برمجية أخرى" },
  kind: { en: "Freelance web projects", ar: "مشاريع ويب حرة" },
  start: "2026-04",
  end: "2026-09",
  accent: "#FF6A1F",
  tagline: {
    en: "Three live websites from my freelance work, beyond Flutter and mobile.",
    ar: "ثلاثة مواقع حية من عملي الحر، خارج نطاق Flutter وتطبيقات الموبايل.",
  },
  summary: {
    en: "Most of this portfolio is Flutter. These are freelance web projects: two online stores and a personal website, each live on Vercel. They do not share one template or one stack — Tohfa and Matn are React and TypeScript apps with a Supabase backend, the Sheikh Amr Ahmed site is a lighter React and JavaScript site that reads from the YouTube Data API.",
    ar: "معظم هذا الموقع عن Flutter، أما هذه فمشاريع ويب من عملي الحر: متجران إلكترونيان وموقع شخصي، وكلها منشورة على Vercel. لا يجمعها قالب واحد ولا مجموعة تقنيات واحدة؛ فتحفة ومتن تطبيقان بـ React وTypeScript مع واجهة خلفية على Supabase، أما موقع الشيخ عمرو أحمد فموقع أخف بـ React وJavaScript يقرأ بياناته من YouTube Data API.",
  },
  role: { en: "Developer · freelance", ar: "مطوّر · عمل حر" },
  /** Front window first: the composition puts sites[order[0]] in front. */
  order: ["tohfa", "matn", "sh-amr-ahmed"] as WebSite["id"][],
};

export const getSite = (id: WebSite["id"]) => sites.find((s) => s.id === id)!;

/** Union of the stacks, most shared first: used by the stack matrix. */
export const stackMatrix = (() => {
  const all = new Map<string, WebSite["id"][]>();
  sites.forEach((s) => s.stack.forEach((t) => all.set(t, [...(all.get(t) ?? []), s.id])));
  return [...all.entries()].sort((a, b) => b[1].length - a[1].length);
})();
