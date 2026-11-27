import type { L, LList } from "@/i18n/config";

export type Experience = {
  id: string;
  role: L;
  org: string;
  orgNote?: L;
  start: string;
  end: string | null;
  place: L;
  summary: L;
  bullets: LList;
  tags: L[];
  /** Case study that came out of this role. */
  project?: string;
  note?: L;
};

export const experience: Experience[] = [
  {
    id: "meeg",
    role: { en: "Autonomous Vehicles Data Analyst", ar: "محلل بيانات المركبات ذاتية القيادة" },
    org: "Micro Engineering Egypt (MEEG) – METI Company",
    start: "2026-09",
    end: null,
    place: { en: "Heliopolis, Cairo · On-site · Full-time", ar: "مصر الجديدة، القاهرة · من مقر العمل · دوام كامل" },
    summary: {
      en: "I work with the data that self-driving systems learn from: what the cameras, LiDAR and radar of a vehicle see on real roads and in simulation.",
      ar: "أعمل على البيانات التي تتعلم منها أنظمة القيادة الذاتية: ما تراه الكاميرات وأجهزة LiDAR والرادار في المركبة على الطرق الحقيقية وفي بيئات المحاكاة.",
    },
    bullets: {
      en: [
        "Work with multi-sensor autonomous-driving data: camera images, LiDAR, radar and on-road driving videos.",
        "Work with data from simulated autonomous-driving environments.",
        "Analyze vehicle and road-user behavior in driving scenarios.",
        "Annotate and label autonomous-vehicle data.",
      ],
      ar: [
        "العمل على بيانات القيادة الذاتية متعددة المستشعرات: صور الكاميرا، وبيانات LiDAR والرادار، ومقاطع فيديو القيادة على الطرق.",
        "العمل على بيانات من بيئات محاكاة للقيادة الذاتية.",
        "تحليل سلوك المركبات ومستخدمي الطريق في سيناريوهات القيادة.",
        "توسيم بيانات المركبات ذاتية القيادة وإضافة التعليقات التوضيحية إليها.",
      ],
    },
    tags: [
      { en: "Camera", ar: "الكاميرا" },
      { en: "LiDAR", ar: "LiDAR" },
      { en: "Radar", ar: "الرادار" },
      { en: "Driving video", ar: "فيديو القيادة" },
      { en: "Simulation", ar: "المحاكاة" },
      { en: "Annotation & labeling", ar: "التوسيم والتعليقات التوضيحية" },
    ],
  },
  {
    id: "athathi",
    role: { en: "Flutter Developer", ar: "مطور Flutter" },
    org: "ATHATHI",
    start: "2025-12",
    end: "2026-08",
    place: { en: "Hybrid · Part-time", ar: "عمل هجين · دوام جزئي" },
    summary: {
      en: "I turned a business's plans into a working Flutter demo, so the team could see and test how the app would work.",
      ar: "حوّلت خطط نشاط تجاري إلى تطبيق تجريبي يعمل بـ Flutter، ليرى الفريق طريقة عمل التطبيق ويجربه.",
    },
    bullets: {
      en: [
        "Built a detailed Flutter demo application based on the business's requirements.",
        "Turned the planned features and user flows into a working demo that showed how the app would work.",
      ],
      ar: [
        "بناء تطبيق تجريبي مفصل باستخدام Flutter بناءً على متطلبات النشاط التجاري.",
        "تحويل الخصائص ومسارات المستخدم المخطط لها إلى نموذج تجريبي عملي يوضح طريقة عمل التطبيق.",
      ],
    },
    tags: [
      { en: "Flutter", ar: "Flutter" },
      { en: "Product demo", ar: "نموذج تجريبي" },
      { en: "User flows", ar: "مسارات المستخدم" },
    ],
    note: {
      en: "The app is confidential, so no screenshots are shown.",
      ar: "التطبيق سري، لذلك لا تُعرض له صور.",
    },
  },
  {
    id: "ibm-2025",
    role: { en: "Advanced Flutter Mobile Application Development Intern", ar: "متدرب التطوير المتقدم لتطبيقات الموبايل باستخدام Flutter" },
    org: "IBM",
    orgNote: { en: "P-TECH Program", ar: "برنامج P-TECH" },
    start: "2025-11",
    end: "2025-12",
    place: { en: "Cairo · On-site", ar: "القاهرة · من مقر العمل" },
    summary: {
      en: "Four weeks, one developer, one complete app: I built EduTech from scratch and finished the internship with an A+ grade.",
      ar: "أربعة أسابيع، ومطور واحد، وتطبيق كامل: بنيت EduTech من الصفر وأنهيت التدريب بتقدير A+‎.",
    },
    bullets: {
      en: [
        "Built EduTech, a smart school sessions app, from scratch as the sole developer, using Flutter and Supabase.",
        "Added an AI study assistant with the Gemini API. It streams answers and uses a system prompt to keep each chat focused on its subject.",
        "Built session tracking: a video player, watch progress saved to Supabase, status filters (completed, pending, missed) and due dates.",
        "Added full Arabic/English localization and user authentication. Completed the internship with an A+ grade.",
      ],
      ar: [
        "بناء تطبيق EduTech لإدارة الحصص المدرسية من الصفر كمطور وحيد، باستخدام Flutter وSupabase.",
        "إضافة مساعد دراسي بالذكاء الاصطناعي عبر Gemini API، يعرض الإجابات بشكل متدفق ويستخدم موجّه نظام (System Prompt) لإبقاء كل محادثة ضمن مادتها.",
        "بناء نظام لمتابعة الحصص: مشغل فيديو، وحفظ تقدم المشاهدة في Supabase، وتصفية الحصص حسب الحالة (مكتملة، قيد الانتظار، فائتة) مع مواعيد الاستحقاق.",
        "إضافة دعم كامل للغتين العربية والإنجليزية ونظام لتسجيل دخول المستخدمين، وإتمام التدريب بتقدير A+‎.",
      ],
    },
    tags: [
      { en: "Flutter", ar: "Flutter" },
      { en: "Supabase", ar: "Supabase" },
      { en: "Gemini API", ar: "Gemini API" },
      { en: "Localization", ar: "التوطين" },
      { en: "Grade A+", ar: "تقدير A+‎" },
    ],
    project: "edutech",
  },
  {
    id: "ibm-2024",
    role: { en: "Flutter Mobile Application Development Intern", ar: "متدرب تطوير تطبيقات الموبايل باستخدام Flutter" },
    org: "IBM",
    orgNote: { en: "P-TECH Summer Internship", ar: "التدريب الصيفي لبرنامج P-TECH" },
    start: "2024-08",
    end: "2024-09",
    place: { en: "Cairo · On-site", ar: "القاهرة · من مقر العمل" },
    summary: {
      en: "My first internship: reading a real banking app's code, improving it, and explaining my changes.",
      ar: "تدريبي الأول: قراءة شيفرة تطبيق مصرفي حقيقي، وتحسينها، وشرح التغييرات التي قمت بها.",
    },
    bullets: {
      en: [
        "Reviewed the source code of IBWallet, a Flutter banking app, as part of a four-week internship.",
        "Improved parts of the code and presented the improvements and findings to the trainer.",
      ],
      ar: [
        "مراجعة الشيفرة المصدرية لتطبيق IBWallet المصرفي المطور باستخدام Flutter، ضمن تدريب مدته أربعة أسابيع.",
        "تحسين أجزاء من الشيفرة، وعرض التحسينات والنتائج على المدرب.",
      ],
    },
    tags: [
      { en: "Code review", ar: "مراجعة الشيفرة" },
      { en: "Flutter", ar: "Flutter" },
      { en: "Presentation", ar: "العرض والتقديم" },
    ],
    project: "ibwallet",
  },
];
