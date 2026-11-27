import type { L, LList } from "@/i18n/config";

export type Leadership = {
  id: string;
  role: L;
  org: string;
  start: string;
  end: string | null;
  previous?: { role: L; start: string; end: string };
  status?: L;
  bullets: LList;
  metrics?: { value: number; suffix?: string; label: L }[];
};

export const leadership: Leadership[] = [
  {
    id: "codejoint",
    role: { en: "Founder", ar: "المؤسس" },
    org: "CodeJoint",
    start: "2025-12",
    end: null,
    status: { en: "Early-stage idea · not launched", ar: "فكرة في مرحلة مبكرة · لم تُطلق بعد" },
    bullets: {
      en: ["Developing the idea for an education startup that plans to offer programming and soft-skills courses."],
      ar: ["تطوير فكرة شركة ناشئة في مجال التعليم تخطط لتقديم دورات في البرمجة والمهارات الشخصية."],
    },
  },
  {
    id: "tedx",
    role: { en: "Head of Flutter Team", ar: "رئيس فريق Flutter" },
    org: "TEDxITech School Youth",
    start: "2025-12",
    end: "2026-03",
    previous: { role: { en: "Vice Head of Flutter Team", ar: "نائب رئيس فريق Flutter" }, start: "2025-07", end: "2025-12" },
    bullets: {
      en: ["Mentored a student Flutter team and created the first project roadmap with timelines and milestones."],
      ar: ["توجيه فريق Flutter من الطلاب، وإعداد خارطة الطريق الأولى للمشروع بجداولها الزمنية ومراحلها الرئيسية."],
    },
  },
  {
    id: "gdg-supervisor",
    role: { en: "Flutter Team Supervisor", ar: "مشرف فريق Flutter" },
    org: "Google Developer Groups on Campus – CIC",
    start: "2025-06",
    end: "2025-09",
    bullets: {
      en: [
        "Supervised 4 Flutter instructors training 60+ students.",
        "Helped plan the course and led sessions on design patterns, state management, navigation and API integration.",
      ],
      ar: [
        "الإشراف على 4 مدربين لـ Flutter يدربون أكثر من 60 طالبًا.",
        "المساعدة في تخطيط الدورة، وتقديم جلسات عن أنماط التصميم، وإدارة الحالة، والتنقل بين الشاشات، ودمج واجهات برمجة التطبيقات.",
      ],
    },
    metrics: [
      { value: 4, label: { en: "instructors supervised", ar: "مدربين تحت إشرافي" } },
      { value: 60, suffix: "+", label: { en: "students trained", ar: "طالبًا في التدريب" } },
    ],
  },
  {
    id: "gdg-instructor",
    role: { en: "Flutter Instructor", ar: "مدرب Flutter" },
    org: "Google Developer Groups on Campus – CIC",
    start: "2024-11",
    end: "2025-05",
    bullets: {
      en: ["Gave weekly Flutter sessions and created hands-on assignments based on real app use cases."],
      ar: ["تقديم جلسات Flutter أسبوعية، وإعداد تكليفات عملية مبنية على حالات استخدام حقيقية للتطبيقات."],
    },
  },
];
