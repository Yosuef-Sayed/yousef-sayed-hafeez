import type { L } from "@/i18n/config";

export type CertCategory = "internship" | "course" | "recognition" | "event";

/**
 * verify  = the issuer's own verification page (official).
 * source  = where the credential was published (e.g. my LinkedIn post) — NOT a verification.
 * dateSource = "posted" when the certificate itself carries no date and `date` is the
 *              month it was shared on LinkedIn (shown as such, never as an issue date).
 */
export type Certificate = {
  id: string;
  title: L;
  issuer: L;
  issuerMark: "ibm" | "gdg" | "blackhorse" | "udemy" | "coursera" | "cls" | "techexpo";
  category: CertCategory;
  date: string;
  dateEnd?: string;
  dateSource?: "posted";
  credentialId?: string;
  details: L[];
  description: L;
  topics?: L[];
  image: { src: string; w: number; h: number };
  verify?: string;
  source?: { href: string; label: L };
};

const POST_LABEL = { en: "Original LinkedIn post", ar: "منشور LinkedIn الأصلي" };
const linkedinPost = (id: string) => ({ href: `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`, label: POST_LABEL });
/** Public post URL as LinkedIn shares it (tracking parameters removed). */
const linkedinShare = (href: string) => ({ href, label: POST_LABEL });

export const certificates: Certificate[] = [
  {
    id: "ibm-advanced-flutter-2025",
    title: { en: "Advanced Flutter Internship", ar: "تدريب Flutter المتقدم" },
    issuer: { en: "IBM · P-TECH Program", ar: "IBM · برنامج P-TECH" },
    issuerMark: "ibm",
    category: "internship",
    date: "2025-11",
    details: [
      { en: "4 weeks", ar: "4 أسابيع" },
      { en: "Grade: A+", ar: "التقدير: A+‎" },
    ],
    description: {
      en: "For completing four weeks of advanced Flutter internship in November 2025. During it I built EduTech from scratch.",
      ar: "لإتمام أربعة أسابيع من تدريب Flutter المتقدم في نوفمبر 2025، وخلاله بنيت تطبيق EduTech من الصفر.",
    },
    image: { src: "/images/certificates/IBM_Intern_Certificate_2.jpg", w: 1024, h: 724 },
    source: linkedinPost("7433293650568253440"),
  },
  {
    id: "gdg-appreciation-2025",
    title: { en: "Certificate of Appreciation – Flutter Supervisor", ar: "شهادة تقدير – مشرف فريق Flutter" },
    issuer: { en: "Google Developer Groups on Campus – CIC", ar: "Google Developer Groups on Campus – CIC" },
    issuerMark: "gdg",
    category: "recognition",
    date: "2025-08",
    credentialId: "CIC-GDG01-JOE-LDGNT1",
    details: [{ en: "Flutter Team Supervisor", ar: "مشرف فريق Flutter" }],
    description: {
      en: "Appreciation for supervising the Flutter team at GDG on Campus – CIC, where 4 instructors trained 60+ students.",
      ar: "تقدير للإشراف على فريق Flutter في GDG on Campus – CIC، حيث درّب 4 مدربين أكثر من 60 طالبًا.",
    },
    image: { src: "/images/certificates/GDG_Certificate.jpg", w: 3501, h: 2475 },
    source: linkedinPost("7364253316786114561"),
  },
  {
    id: "blackhorse-flutter-2025",
    title: { en: "Flutter Course", ar: "دورة Flutter" },
    issuer: { en: "Black Horse Courses", ar: "Black Horse Courses" },
    issuerMark: "blackhorse",
    category: "course",
    date: "2025-02",
    details: [
      { en: "36 hours", ar: "36 ساعة" },
      { en: "Grade: Excellent", ar: "التقدير: ممتاز" },
    ],
    description: {
      en: "A 36-hour Flutter course, completed with an Excellent grade.",
      ar: "دورة Flutter مدتها 36 ساعة، أتممتها بتقدير ممتاز.",
    },
    image: { src: "/images/certificates/BlackHorse_Certificate.jpg", w: 2114, h: 3000 },
    source: linkedinPost("7305617542968918017"),
  },
  {
    id: "udemy-dart-2024",
    title: { en: "The Complete Dart Development Guide", ar: "The Complete Dart Development Guide" },
    issuer: { en: "Udemy", ar: "Udemy" },
    issuerMark: "udemy",
    category: "course",
    date: "2024-10-20",
    credentialId: "UC-6e56beb5-902c-440e-bfaa-3a2127d85389",
    details: [{ en: "7.5 total hours", ar: "7.5 ساعات إجمالًا" }],
    description: {
      en: "An online course on the Dart language, the base of every Flutter app I build.",
      ar: "دورة عبر الإنترنت في لغة Dart، أساس كل تطبيق Flutter أبنيه.",
    },
    image: { src: "/images/certificates/Udemy_Dart_Certificate.jpg", w: 1600, h: 1190 },
    verify: "https://www.udemy.com/certificate/UC-6e56beb5-902c-440e-bfaa-3a2127d85389/",
  },
  {
    id: "tech-expo-2024",
    title: { en: "Certificate of Achievement – “Unleash the Power of Technology”", ar: "شهادة إنجاز – فعالية “Unleash the Power of Technology”" },
    issuer: { en: "TECH EXPO", ar: "TECH EXPO" },
    issuerMark: "techexpo",
    category: "event",
    // The certificate is undated; this is when I shared it on LinkedIn (9 Oct 2024).
    date: "2024-10",
    dateSource: "posted",
    details: [
      { en: "Event attendance", ar: "حضور فعالية" },
      { en: "Season 1 opening event", ar: "افتتاح الموسم الأول" },
    ],
    description: {
      en: "Awarded for attending “Unleash the Power of Technology”, the opening event of Tech Expo’s first season. The certificate is signed by Ahmed Moataz (Founder) and Lujain Osama (Co-Founder), and shows IBM Partner Plus and Microsoft under “Powered by”.",
      ar: "مُنحت لحضور فعالية “Unleash the Power of Technology”، وهي الفعالية الافتتاحية للموسم الأول من Tech Expo. الشهادة موقّعة من أحمد معتز (المؤسس) ولُجين أسامة (الشريك المؤسس)، ويظهر عليها شعارا IBM Partner Plus وMicrosoft تحت عبارة “Powered by”.",
    },
    image: { src: "/images/certificates/TECH_EXPO_Certificate.jpeg", w: 2048, h: 1448 },
    // shared at lnkd.in/p/dbSgQaXA
    source: linkedinShare("https://www.linkedin.com/posts/yosf-s-hafeez_innovation-techcommunity-ugcPost-7249826919288881154-oqxT/"),
  },
  {
    id: "coursera-pm-2024",
    title: { en: "Foundations of Project Management", ar: "Foundations of Project Management" },
    issuer: { en: "Google · Coursera", ar: "Google · Coursera" },
    issuerMark: "coursera",
    category: "course",
    date: "2024-09-20",
    credentialId: "KT33J66TR7CO",
    details: [{ en: "Online course", ar: "دورة عبر الإنترنت" }],
    description: {
      en: "An online course by Google, offered through Coursera, on the basics of project management.",
      ar: "دورة عبر الإنترنت من Google على منصة Coursera في أساسيات إدارة المشاريع.",
    },
    image: { src: "/images/certificates/Google_Coursera_Certificate.jpg", w: 3300, h: 2550 },
    verify: "https://coursera.org/verify/KT33J66TR7CO",
  },
  {
    id: "ibm-ptech-summer-2024",
    title: { en: "P-TECH Summer Internship – Advanced Flutter Course", ar: "التدريب الصيفي لبرنامج P-TECH – دورة Flutter المتقدمة" },
    issuer: { en: "IBM · P-TECH", ar: "IBM · برنامج P-TECH" },
    issuerMark: "ibm",
    category: "internship",
    date: "2024-08",
    details: [{ en: "4 weeks", ar: "4 أسابيع" }],
    description: {
      en: "For completing four weeks of the Advanced Flutter Course internship in August 2024, where I reviewed and improved the IBWallet app.",
      ar: "لإتمام أربعة أسابيع من تدريب دورة Flutter المتقدمة في أغسطس 2024، وفيه راجعت تطبيق IBWallet وحسّنته.",
    },
    image: { src: "/images/certificates/IBM_Intern_Certificate.jpg", w: 2000, h: 1414 },
    source: linkedinPost("7314209648432070656"),
  },
  {
    id: "cls-dsml-2024",
    title: { en: "Data Science & Machine Learning Diploma", ar: "دبلومة علوم البيانات وتعلم الآلة" },
    issuer: { en: "CLS Learning Solutions", ar: "CLS Learning Solutions" },
    issuerMark: "cls",
    category: "course",
    date: "2024-02-06",
    dateEnd: "2024-04-28",
    credentialId: "0090908",
    details: [{ en: "Diploma", ar: "دبلومة" }],
    description: {
      en: "A diploma in data science and machine learning with Python.",
      ar: "دبلومة في علوم البيانات وتعلم الآلة باستخدام Python.",
    },
    topics: [
      { en: "Python", ar: "Python" },
      { en: "Statistics", ar: "الإحصاء" },
      { en: "Pandas", ar: "Pandas" },
      { en: "Matplotlib", ar: "Matplotlib" },
      { en: "Scikit-learn", ar: "Scikit-learn" },
      { en: "Machine learning", ar: "تعلم الآلة" },
      { en: "Introduction to NLP", ar: "مقدمة في معالجة اللغات الطبيعية" },
    ],
    image: { src: "/images/certificates/CLS_Certificate.jpg", w: 3515, h: 2316 },
    // shared at lnkd.in/p/dY-MKMsP
    source: linkedinShare("https://www.linkedin.com/posts/yosf-s-hafeez_datascience-machinelearning-certified-ugcPost-7249870088307122176-uKm_/"),
  },
];
