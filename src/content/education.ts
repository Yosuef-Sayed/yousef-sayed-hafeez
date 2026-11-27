import type { L } from "@/i18n/config";

export type Education = {
  id: string;
  school: L;
  degree: L;
  start: string;
  end: string;
  expected?: boolean;
  status: L;
  listTitle: L;
  list: L[];
};

export const education: Education[] = [
  {
    id: "nctu",
    school: { en: "New Cairo Technological University", ar: "جامعة القاهرة الجديدة التكنولوجية" },
    degree: {
      en: "Bachelor of Technology, Computer Software Engineering · AI & Digital Transformation Program",
      ar: "بكالوريوس التكنولوجيا، هندسة برمجيات الحاسب · برنامج الذكاء الاصطناعي والتحول الرقمي",
    },
    start: "2026-09",
    end: "2030-07",
    expected: true,
    status: { en: "First year · first semester", ar: "السنة الأولى · الفصل الدراسي الأول" },
    listTitle: { en: "Studying this semester", ar: "مواد هذا الفصل" },
    list: [
      { en: "Programming (Java)", ar: "البرمجة (Java)" },
      { en: "Object-Oriented Programming (Java)", ar: "البرمجة كائنية التوجه (Java)" },
      { en: "Web Essentials (HTML, CSS, Tailwind)", ar: "أساسيات الويب (HTML وCSS وTailwind)" },
      { en: "Technical Mathematics I", ar: "الرياضيات التقنية 1" },
      { en: "Technical English I", ar: "اللغة الإنجليزية التقنية 1" },
      { en: "Professional Practice & Communication", ar: "الممارسة المهنية والتواصل" },
    ],
  },
  {
    id: "itech",
    school: { en: "I-TECH School for Applied Technology", ar: "مدرسة I-TECH للتكنولوجيا التطبيقية" },
    degree: {
      en: "High School Diploma, Computer Science · IBM P-TECH model",
      ar: "دبلوم المدرسة الثانوية، علوم الحاسب · وفق نموذج IBM P-TECH",
    },
    start: "2021-09",
    end: "2026-06",
    status: { en: "Graduated · June 2026", ar: "تخرجت · يونيو 2026" },
    listTitle: { en: "What the program covered", ar: "ما تضمنه البرنامج" },
    list: [
      { en: "Java & object-oriented programming", ar: "Java والبرمجة كائنية التوجه" },
      { en: "Web development", ar: "تطوير الويب" },
      { en: "Flutter mobile development", ar: "تطوير تطبيقات الموبايل بـ Flutter" },
      { en: "Databases with MySQL", ar: "قواعد البيانات باستخدام MySQL" },
      { en: "AI essentials & machine learning", ar: "أساسيات الذكاء الاصطناعي وتعلم الآلة" },
      { en: "Two IBM internships (2024, 2025)", ar: "تدريبان لدى IBM (‏2024 و2025)" },
    ],
  },
];
