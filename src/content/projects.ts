import type { L, LList } from "@/i18n/config";

export type Shot = { src: string; w: number; h: number; alt: L };
export type ProjectLink = { kind: "github" | "pubdev" | "demo" | "web" | "file"; href: string; label: L };
export type Layer = { name: L; items: string[] };

export type Project = {
  slug: string;
  name: string;
  kind: L;
  start: string;
  end?: string;
  accent: string;
  icon: { src: string; w: number; h: number; wide?: boolean };
  tagline: L;
  summary: L;
  context: L;
  role: L;
  responsibilities: LList;
  features: { title: L; body: L }[];
  layers: Layer[];
  stack: string[];
  challenges: { problem: L; solution: L }[];
  outcomes: { value: string; label: L }[];
  links: ProjectLink[];
  shots: Shot[];
  notes?: L[];
  demo?: "weather" | "cli" | "scanner";
};

const phone = (src: string, w: number, h: number, en: string, ar: string): Shot => ({ src, w, h, alt: { en, ar } });

export const projects: Project[] = [
  {
    slug: "quran-ayah-detector",
    name: "Quran Pages With Ayah Detector",
    kind: { en: "Open-source Flutter package", ar: "حزمة Flutter مفتوحة المصدر" },
    start: "2025-11",
    end: "2026-04",
    accent: "#C9A45C",
    icon: { src: "/images/projects/pubdev-logo.svg", w: 512, h: 512 },
    tagline: {
      en: "Quran pages that know which ayah you touched.",
      ar: "صفحات مصحف تعرف أي آية لمستها.",
    },
    summary: {
      en: "An open-source Flutter package on pub.dev. It shows the 604 pages of the Mushaf as images, and when the user taps or long-presses an ayah, it returns the surah and ayah number and highlights the selection. It also has a search overlay, an ayah action menu, fast page scrubbing and a Dart CLI that sets up all the assets with one command.",
      ar: "حزمة Flutter مفتوحة المصدر على pub.dev. تعرض صفحات المصحف الـ 604 كصور، وعندما يضغط المستخدم على آية أو يضغط عليها مطولًا تعيد رقم السورة ورقم الآية وتظلل الآية المختارة. وتضم أيضًا بحثًا مدمجًا، وقائمة إجراءات للآية، وتنقلًا سريعًا بين الصفحات، وأداة سطر أوامر بلغة Dart تجهز كل الملفات بأمر واحد.",
    },
    context: {
      en: "A Quran app needs exact Mushaf pages and a reliable way to know which ayah the reader selected. Doing this by hand means downloading hundreds of page images and declaring hundreds of fonts in pubspec.yaml. The package turns all of that into one widget and one command.",
      ar: "يحتاج تطبيق القرآن إلى صفحات مصحف مطابقة وطريقة موثوقة لمعرفة الآية التي اختارها القارئ. وتنفيذ ذلك يدويًا يعني تنزيل مئات الصور وتعريف مئات الخطوط في ملف pubspec.yaml. الحزمة تختصر كل ذلك في عنصر واجهة واحد وأمر واحد.",
    },
    role: { en: "Author and maintainer", ar: "المؤلف والمسؤول عن الصيانة" },
    responsibilities: {
      en: [
        "Designed the public API: QuranPageView, QuranPageController and AyahActionOption.",
        "Built ayah detection, the search overlay, the long-press action menu and page scrubbing.",
        "Wrote the Assets CLI that downloads the pages and fonts and edits pubspec.yaml.",
        "Published 16 versions to pub.dev between November 2025 and April 2026, with a changelog and documentation.",
      ],
      ar: [
        "تصميم الواجهة البرمجية العامة: QuranPageView وQuranPageController وAyahActionOption.",
        "بناء تحديد الآيات، وواجهة البحث، وقائمة الإجراءات عند الضغط المطول، والتنقل السريع بين الصفحات.",
        "كتابة أداة سطر الأوامر التي تنزّل الصفحات والخطوط وتعدّل ملف pubspec.yaml.",
        "نشر 16 إصدارًا على pub.dev بين نوفمبر 2025 وأبريل 2026، مع سجل للتغييرات وتوثيق كامل.",
      ],
    },
    features: [
      { title: { en: "Ayah detection", ar: "تحديد الآية" }, body: { en: "Tap or long-press any ayah to get its surah and ayah number, with the selection highlighted on the page.", ar: "اضغط أو اضغط مطولًا على أي آية لتحصل على رقم السورة والآية، مع تظليل الآية على الصفحة." } },
      { title: { en: "Search overlay", ar: "بحث مدمج" }, body: { en: "Search the whole Quran. Surah names come first, shown with calligraphic glyphs, and a result opens the right page with the ayah highlighted.", ar: "ابحث في القرآن كاملًا. تظهر أسماء السور أولًا بخط مزخرف، ويفتح كل نتيجة الصفحة الصحيحة مع تظليل الآية." } },
      { title: { en: "Ayah action menu", ar: "قائمة إجراءات الآية" }, body: { en: "Long-press opens a menu: copy the ayah, copy it with its reference, or save it as an image. Developers can add their own actions.", ar: "الضغط المطول يفتح قائمة: نسخ الآية، أو نسخها مع مرجعها، أو حفظها كصورة. ويمكن للمطورين إضافة إجراءاتهم الخاصة." } },
      { title: { en: "Page scrubbing", ar: "تنقل سريع بين الصفحات" }, body: { en: "Video-style scrubbing with page previews for fast navigation across 604 pages.", ar: "تنقل بأسلوب مشغلات الفيديو مع معاينة للصفحات، للانتقال بسرعة بين 604 صفحة." } },
      { title: { en: "Theming", ar: "تخصيص المظهر" }, body: { en: "More than 20 color and style options, with automatic light and dark mode support.", ar: "أكثر من 20 خيارًا للألوان والأنماط، مع دعم تلقائي للوضعين الفاتح والداكن." } },
      { title: { en: "Assets CLI", ar: "أداة تجهيز الملفات" }, body: { en: "One command downloads 604 page images and 605 fonts and writes every declaration into pubspec.yaml.", ar: "أمر واحد ينزّل 604 صورة للصفحات و605 خطوط ويكتب كل التعريفات في ملف pubspec.yaml." } },
    ],
    layers: [
      { name: { en: "Widget API", ar: "واجهة الاستخدام البرمجية" }, items: ["QuranPageView", "QuranPageController", "AyahActionOption"] },
      { name: { en: "Interaction", ar: "التفاعل" }, items: ["PageView (reverse: true)", "Tap · long-press", "Scrubbing", "Search sheet"] },
      { name: { en: "Quran data", ar: "بيانات القرآن" }, items: ["Ayah segments per page", "Surah & juz glyphs", "Page ↔ surah/ayah", "Quran text"] },
      { name: { en: "Assets & tooling", ar: "الملفات والأدوات" }, items: ["quran_assets_cli", "604 page images", "605 fonts", "yaml_edit · archive · http"] },
    ],
    stack: ["Flutter", "Dart", "Dart CLI", "args", "http", "archive", "yaml_edit", "path_provider", "share_plus", "hive"],
    challenges: [
      {
        problem: { en: "Some pages hold the start of more than one surah (for example Al-Ikhlas, Al-Falaq and An-Nas), so a page number alone cannot tell which surah a search result means.", ar: "بعض الصفحات تحتوي على بداية أكثر من سورة (مثل الإخلاص والفلق والناس)، لذلك لا يكفي رقم الصفحة لمعرفة السورة المقصودة في نتيجة البحث." },
        solution: { en: "A surah-to-glyph mapping identifies the right surah and sends the reader to its exact start.", ar: "ربط كل سورة برمزها الخطي يحدد السورة الصحيحة وينقل القارئ إلى بدايتها بالضبط." },
      },
      {
        problem: { en: "Every app needs 604 page images and 605 font files, all declared in pubspec.yaml. By hand, this is slow and easy to break.", ar: "كل تطبيق يحتاج إلى 604 صورة للصفحات و605 ملف خط، وكلها يجب تعريفها في pubspec.yaml. وتنفيذ ذلك يدويًا بطيء وسهل الخطأ." },
        solution: { en: "The CLI downloads the archives (curl, then wget, then a pure-Dart HTTP fallback), unzips them with the archive package and edits pubspec.yaml with yaml_edit.", ar: "تنزّل أداة سطر الأوامر الملفات المضغوطة (باستخدام curl ثم wget ثم بديل HTTP مكتوب بلغة Dart)، وتفك ضغطها بحزمة archive، وتعدّل pubspec.yaml بحزمة yaml_edit." },
      },
      {
        problem: { en: "The Mushaf is read from right to left, but a default PageView swipes the other way.", ar: "يُقرأ المصحف من اليمين إلى اليسار، بينما يتنقل PageView الافتراضي في الاتجاه المعاكس." },
        solution: { en: "The pages run in a reversed PageView, so a swipe always moves in the reading direction.", ar: "تُعرض الصفحات في PageView معكوس، فيتحرك السحب دائمًا في اتجاه القراءة." },
      },
    ],
    outcomes: [
      { value: "160/160", label: { en: "pub points", ar: "نقاط pub" } },
      { value: "16", label: { en: "published versions", ar: "إصدارًا منشورًا" } },
      { value: "5", label: { en: "platforms supported", ar: "منصات مدعومة" } },
      { value: "MIT", label: { en: "open-source license", ar: "رخصة مفتوحة المصدر" } },
    ],
    links: [
      { kind: "pubdev", href: "https://pub.dev/packages/quran_pages_with_ayah_detector", label: { en: "View on pub.dev", ar: "عرض على pub.dev" } },
      { kind: "github", href: "https://github.com/Yosuef-Sayed/quran_pages_with_ayah_detector", label: { en: "Source on GitHub", ar: "الشيفرة على GitHub" } },
    ],
    shots: [
      phone("/images/screenshots/Quran_1.jpeg", 1080, 2400, "A Mushaf page with one ayah highlighted after a long-press", "صفحة من المصحف مع تظليل آية بعد الضغط المطول"),
      phone("/images/screenshots/Quran_2.jpeg", 1080, 2400, "The search overlay showing surah and ayah results", "واجهة البحث تعرض نتائج السور والآيات"),
    ],
    demo: "cli",
  },
  {
    slug: "edutech",
    name: "EduTech",
    kind: { en: "Smart school sessions app · IBM internship", ar: "تطبيق لإدارة الحصص المدرسية · تدريب IBM" },
    start: "2025-11",
    end: "2025-12",
    accent: "#5B7CFF",
    icon: { src: "/images/projects/EduTech.png", w: 1080, h: 1080 },
    tagline: {
      en: "A school sessions app with an AI study assistant, built solo in four weeks.",
      ar: "تطبيق للحصص المدرسية مع مساعد دراسي بالذكاء الاصطناعي، بنيته وحدي في أربعة أسابيع.",
    },
    summary: {
      en: "EduTech helps students follow their school sessions. They watch session videos, see what is completed, pending or missed, and ask an AI assistant about each subject. I built it from scratch, as the only developer, during the IBM P-TECH Advanced Flutter internship, and finished with an A+ grade.",
      ar: "يساعد EduTech الطلاب على متابعة حصصهم المدرسية: يشاهدون فيديوهات الحصص، ويعرفون ما اكتمل وما ينتظر وما فات، ويسألون مساعدًا بالذكاء الاصطناعي عن كل مادة. بنيته من الصفر كمطور وحيد خلال تدريب Flutter المتقدم لدى IBM ضمن برنامج P-TECH، وأنهيته بتقدير A+‎.",
    },
    context: {
      en: "Students need one place to follow their sessions, catch up on what they missed and get help with a subject. EduTech puts sessions, videos, progress and an AI assistant into one bilingual app.",
      ar: "يحتاج الطالب إلى مكان واحد يتابع فيه حصصه، ويلحق بما فاته، ويحصل على مساعدة في المادة. يجمع EduTech الحصص والفيديوهات والتقدم والمساعد الذكي في تطبيق واحد باللغتين.",
    },
    role: { en: "Sole developer · built from scratch", ar: "مطور وحيد · من الصفر" },
    responsibilities: {
      en: [
        "Planned the app as feature folders: auth, dashboard, session and chat.",
        "Built sign up, sign in, email verification and password recovery with Supabase Auth.",
        "Stored sessions and each student's progress in Supabase tables.",
        "Connected Gemini through flutter_gemini with streamed answers and a subject-based system prompt.",
        "Added Arabic and English with gen-l10n ARB files.",
      ],
      ar: [
        "تنظيم التطبيق في مجلدات حسب الخاصية: الدخول، ولوحة التحكم، والحصة، والمحادثة.",
        "بناء إنشاء الحساب، وتسجيل الدخول، وتأكيد البريد، واستعادة كلمة المرور باستخدام Supabase Auth.",
        "حفظ الحصص وتقدم كل طالب في جداول Supabase.",
        "ربط Gemini عبر flutter_gemini مع إجابات متدفقة وموجّه نظام خاص بكل مادة.",
        "إضافة العربية والإنجليزية باستخدام ملفات ARB وأداة gen-l10n.",
      ],
    },
    features: [
      { title: { en: "AI study assistant", ar: "مساعد دراسي ذكي" }, body: { en: "A Gemini chat for each subject. Answers stream in as they are written, and a system prompt keeps the chat on its subject.", ar: "محادثة مع Gemini لكل مادة. تظهر الإجابات أثناء كتابتها، ويُبقي موجّه النظام المحادثة ضمن موضوع المادة." } },
      { title: { en: "Session player", ar: "مشغل الحصص" }, body: { en: "Session videos play inside the app with media_kit, and watch progress is saved to Supabase.", ar: "تعمل فيديوهات الحصص داخل التطبيق عبر media_kit، ويُحفظ تقدم المشاهدة في Supabase." } },
      { title: { en: "Status tracking", ar: "متابعة الحالة" }, body: { en: "Sessions are counted and filtered as completed, pending or missed, with due dates.", ar: "تُحصى الحصص وتُصفّى حسب حالتها: مكتملة، أو قيد الانتظار، أو فائتة، مع مواعيد الاستحقاق." } },
      { title: { en: "Subjects & books", ar: "المواد والكتب" }, body: { en: "Each subject has its own sessions and reading material.", ar: "لكل مادة حصصها ومراجعها الخاصة." } },
      { title: { en: "Accounts", ar: "الحسابات" }, body: { en: "Sign up, sign in, email verification and password recovery.", ar: "إنشاء حساب، وتسجيل دخول، وتأكيد البريد، واستعادة كلمة المرور." } },
      { title: { en: "Two languages", ar: "لغتان" }, body: { en: "The full interface works in Arabic and English.", ar: "الواجهة كاملة تعمل بالعربية والإنجليزية." } },
    ],
    layers: [
      { name: { en: "Presentation", ar: "العرض" }, items: ["auth", "dashboard", "session", "chat", "GoRouter"] },
      { name: { en: "Services", ar: "الخدمات" }, items: ["SupabaseAuthService", "SupabaseSessionsService", "VideoProgressService"] },
      { name: { en: "AI", ar: "الذكاء الاصطناعي" }, items: ["flutter_gemini", "System prompt per subject", "Streamed answers", "dash_chat_2"] },
      { name: { en: "Backend & platform", ar: "الخادم والمنصة" }, items: ["Supabase Auth", "sessions", "user_progress", "media_kit", "gen-l10n"] },
    ],
    stack: ["Flutter", "Dart", "Supabase", "Gemini API", "flutter_gemini", "media_kit", "GoRouter", "gen-l10n", "dash_chat_2"],
    challenges: [
      {
        problem: { en: "A general chatbot drifts away from the lesson.", ar: "روبوت المحادثة العام يبتعد عن موضوع الدرس." },
        solution: { en: "Each chat starts with a system prompt tied to its subject, and answers stream in so the student reads them right away.", ar: "تبدأ كل محادثة بموجّه نظام مرتبط بمادتها، وتظهر الإجابات بشكل متدفق فيقرؤها الطالب فورًا." },
      },
      {
        problem: { en: "Students need to know which sessions they finished and which they still owe.", ar: "يحتاج الطالب إلى معرفة الحصص التي أنهاها والحصص المتبقية عليه." },
        solution: { en: "A video progress service saves watch progress to Supabase, and the dashboard turns it into completed, pending and missed counters.", ar: "خدمة لتقدم الفيديو تحفظ نسبة المشاهدة في Supabase، وتحوّلها لوحة التحكم إلى عدادات للحصص المكتملة والمنتظرة والفائتة." },
      },
      {
        problem: { en: "One codebase had to feel native in Arabic and in English.", ar: "كان على شيفرة واحدة أن تبدو طبيعية بالعربية والإنجليزية." },
        solution: { en: "All text lives in app_en.arb and app_ar.arb, generated with gen-l10n and switched by a localization service.", ar: "كل النصوص في ملفي app_en.arb وapp_ar.arb، تُولَّد عبر gen-l10n وتُبدَّل من خلال خدمة للتوطين." },
      },
    ],
    outcomes: [
      { value: "A+", label: { en: "internship grade", ar: "تقدير التدريب" } },
      { value: "1", label: { en: "developer, from scratch", ar: "مطور واحد من الصفر" } },
      { value: "4", label: { en: "weeks", ar: "أسابيع" } },
      { value: "2", label: { en: "languages", ar: "لغتان" } },
    ],
    links: [
      { kind: "github", href: "https://github.com/Yosuef-Sayed/smart_school_sessions_management", label: { en: "Source on GitHub", ar: "الشيفرة على GitHub" } },
    ],
    shots: [
      phone("/images/screenshots/EduTech_1.png", 461, 1040, "Sign-in screen with email or student ID", "شاشة تسجيل الدخول بالبريد أو رقم الطالب"),
      phone("/images/screenshots/EduTech_2.png", 461, 1040, "Available sessions with counters and the status filter", "الحصص المتاحة مع العدادات وتصفية الحالة"),
      phone("/images/screenshots/EduTech_3.png", 461, 1040, "Subjects, subject books and subject sessions", "المواد وكتبها وحصصها"),
      phone("/images/screenshots/EduTech_5.png", 461, 1040, "Session details with the video player and watch progress", "تفاصيل الحصة مع مشغل الفيديو وتقدم المشاهدة"),
      phone("/images/screenshots/EduTech_6.png", 480, 1040, "The AI assistant answering a Flutter question", "المساعد الذكي يجيب عن سؤال في Flutter"),
      phone("/images/screenshots/EduTech_4.png", 461, 1040, "Profile and settings: password, language, sign out", "الملف الشخصي والإعدادات: كلمة المرور واللغة وتسجيل الخروج"),
    ],
  },
  {
    slug: "turing-registration",
    name: "Turing Registration",
    kind: { en: "QR attendance app", ar: "تطبيق تسجيل حضور عبر QR" },
    start: "2026-03",
    accent: "#DC391C",
    icon: { src: "/images/projects/Turing.png", w: 1920, h: 1920 },
    tagline: {
      en: "Scan a ticket, check the attendee in, stop the second scan.",
      ar: "امسح التذكرة، سجّل الحضور، وامنع المسح المكرر.",
    },
    summary: {
      en: "Turing Registration is a Flutter app for checking in event attendees. Staff scan the attendee's QR ticket or type the code. The app checks it with the event's REST API, then lists the checked-in attendees and saves them on the device. The code follows the MVVM pattern.",
      ar: "Turing Registration تطبيق Flutter لتسجيل حضور الفعاليات. يمسح المنظم رمز QR في تذكرة الحاضر أو يكتب رمزها، فيتحقق التطبيق منها عبر REST API الخاص بالفعالية، ثم يعرض الحاضرين ويحفظهم على الجهاز. والشيفرة مبنية بنمط MVVM.",
    },
    context: {
      en: "At an event entrance, staff need to check tickets fast and must not let one ticket in twice, even when a QR code will not scan.",
      ar: "عند مدخل الفعالية يحتاج المنظمون إلى التحقق من التذاكر بسرعة، ويجب ألا تدخل التذكرة نفسها مرتين، حتى لو تعذر مسح رمز QR.",
    },
    role: { en: "Flutter developer · architecture, scanner and API", ar: "مطور Flutter · المعمارية والماسح والربط بالخادم" },
    responsibilities: {
      en: [
        "Built the scanner screen with mobile_scanner, a framing overlay, flash and camera-switch controls.",
        "Added manual code entry for tickets that cannot be scanned.",
        "Connected check-in to the REST API and handled success, not found and already-checked-in responses.",
        "Built the attendee list and saved it on the device with SharedPreferences.",
        "Structured the app with MVVM: views, ViewModels with Provider, and get_it for dependencies.",
      ],
      ar: [
        "بناء شاشة الماسح باستخدام mobile_scanner مع إطار للتوجيه وأزرار للفلاش وتبديل الكاميرا.",
        "إضافة إدخال يدوي للرمز للتذاكر التي يتعذر مسحها.",
        "ربط تسجيل الحضور بـ REST API والتعامل مع حالات النجاح، وعدم وجود التذكرة، والتسجيل المسبق.",
        "بناء قائمة الحاضرين وحفظها على الجهاز عبر SharedPreferences.",
        "تنظيم التطبيق بنمط MVVM: واجهات، ونماذج عرض مع Provider، وget_it لإدارة الاعتماديات.",
      ],
    },
    features: [
      { title: { en: "QR scanning", ar: "مسح رمز QR" }, body: { en: "A camera scanner with a framing overlay, a flash toggle and a camera switch.", ar: "ماسح بالكاميرا مع إطار للتوجيه وزر للفلاش وزر لتبديل الكاميرا." } },
      { title: { en: "Manual code", ar: "إدخال يدوي" }, body: { en: "Staff can type the ticket code when a QR code will not scan.", ar: "يمكن للمنظم كتابة رمز التذكرة عندما يتعذر مسح رمز QR." } },
      { title: { en: "Live check-in", ar: "تسجيل فوري" }, body: { en: "Every code goes to the event's REST API. The app shows success, \"ticket not found\" or \"already checked in\".", ar: "يُرسَل كل رمز إلى REST API الخاص بالفعالية، ويعرض التطبيق النجاح أو «التذكرة غير موجودة» أو «تم التسجيل مسبقًا»." } },
      { title: { en: "Duplicate protection", ar: "منع التكرار" }, body: { en: "A used ticket comes back as a conflict (HTTP 409), and the local list blocks repeated scans.", ar: "التذكرة المستخدمة تعود بحالة تعارض (HTTP 409)، والقائمة المحلية تمنع تكرار المسح." } },
      { title: { en: "Attendee list", ar: "قائمة الحاضرين" }, body: { en: "Checked-in attendees with their ticket codes, saved on the device.", ar: "الحاضرون المسجلون مع رموز تذاكرهم، محفوظون على الجهاز." } },
    ],
    layers: [
      { name: { en: "Views", ar: "الواجهات" }, items: ["HomeView", "AttendeesView", "SplashView", "GoRouter"] },
      { name: { en: "ViewModels", ar: "نماذج العرض" }, items: ["TicketScannerVM", "AttendeesVM", "ChangeNotifier + Provider"] },
      { name: { en: "Models", ar: "النماذج" }, items: ["TicketDataModel", "AttendeeDataModel"] },
      { name: { en: "Services", ar: "الخدمات" }, items: ["http.Client → /api/ticket/check", "SharedPreferences", "mobile_scanner", "get_it"] },
    ],
    stack: ["Flutter", "Dart", "MVVM", "Provider", "get_it", "mobile_scanner", "http", "REST API", "SharedPreferences", "GoRouter"],
    challenges: [
      {
        problem: { en: "One ticket must open the door only once, even if two staff members scan it.", ar: "يجب أن تُستخدم التذكرة مرة واحدة فقط، حتى لو مسحها منظمان مختلفان." },
        solution: { en: "The server answers 409 for a used ticket. The app maps 200, 404 and 409 to clear states and keeps its own list to block repeats.", ar: "يرد الخادم بالحالة 409 للتذكرة المستخدمة، ويحوّل التطبيق الحالات 200 و404 و409 إلى رسائل واضحة، ويحتفظ بقائمته الخاصة لمنع التكرار." },
      },
      {
        problem: { en: "Scanner code, API calls and lists can easily get mixed inside the screens.", ar: "يسهل أن تختلط شيفرة الماسح والاتصال بالخادم والقوائم داخل الشاشات." },
        solution: { en: "MVVM keeps the views simple: TicketScannerVM talks to the API and hands new attendees to AttendeesVM.", ar: "يُبقي نمط MVVM الواجهات بسيطة: يتواصل TicketScannerVM مع الخادم ويسلّم الحاضرين الجدد إلى AttendeesVM." },
      },
    ],
    outcomes: [
      { value: "MVVM", label: { en: "architecture", ar: "المعمارية" } },
      { value: "3", label: { en: "server answers handled", ar: "ردود من الخادم مُعالجة" } },
      { value: "2", label: { en: "ways to check in: QR or code", ar: "طريقتان للتسجيل: QR أو الرمز" } },
    ],
    links: [
      { kind: "github", href: "https://github.com/Yosuef-Sayed/turing_registration", label: { en: "Source on GitHub", ar: "الشيفرة على GitHub" } },
    ],
    shots: [
      phone("/images/screenshots/Turing_1.jpeg", 720, 1600, "Scanner screen with code entry, scan frame, flash and camera controls", "شاشة الماسح مع إدخال الرمز وإطار المسح وأزرار الفلاش والكاميرا"),
      phone("/images/screenshots/Turing_2.jpeg", 720, 1600, "The \"Ticket Not Found\" dialog", "رسالة «التذكرة غير موجودة»"),
      phone("/images/screenshots/Turing_3.jpeg", 720, 1600, "Attendee list with two checked-in attendees (personal details blurred)", "قائمة الحاضرين وفيها حاضران مسجلان (البيانات الشخصية مموهة)"),
    ],
    notes: [
      { en: "Attendee names, e-mails and ticket codes are blurred in the screenshots to protect their privacy.", ar: "تم تمويه أسماء الحاضرين وبريدهم ورموز تذاكرهم في الصور لحماية خصوصيتهم." },
    ],
    demo: "scanner",
  },
  {
    slug: "feather",
    name: "Feather",
    kind: { en: "Weather app", ar: "تطبيق طقس" },
    start: "2026-01",
    accent: "#3F7BF5",
    icon: { src: "/images/projects/Feather.png", w: 512, h: 512 },
    tagline: {
      en: "A calm weather app with GPS, city search and 16-day forecasts.",
      ar: "تطبيق طقس هادئ يدعم GPS والبحث عن المدن وتوقعات 16 يومًا.",
    },
    summary: {
      en: "Feather shows the current weather, the next 24 hours and up to 16 days ahead, for the user's GPS location or any saved city. The data comes from the free Open-Meteo API, and the code is split into data, domain and presentation layers.",
      ar: "يعرض Feather الطقس الحالي والساعات الـ 24 القادمة وحتى 16 يومًا، لموقع المستخدم عبر GPS أو لأي مدينة محفوظة. البيانات من واجهة Open-Meteo المجانية، والشيفرة مقسمة إلى طبقات data وdomain وpresentation.",
    },
    context: {
      en: "I wanted a weather app that is pleasant to read and easy to maintain, so every feature sits in a clear layer.",
      ar: "أردت تطبيق طقس مريحًا في القراءة وسهلًا في الصيانة، فوضعت كل خاصية في طبقة واضحة.",
    },
    role: { en: "Designer and developer", ar: "التصميم والتطوير" },
    responsibilities: {
      en: [
        "Built the weather feature: remote data source, models, provider and screens.",
        "Added city search with the Open-Meteo Geocoding API and GPS location with geolocator.",
        "Built settings for temperature, wind and pressure units, saved with SharedPreferences.",
        "Designed the UI: glass containers, shimmer loading, motion with flutter_animate.",
      ],
      ar: [
        "بناء خاصية الطقس: مصدر البيانات البعيد، والنماذج، والـ Provider، والشاشات.",
        "إضافة البحث عن المدن عبر Open-Meteo Geocoding API وتحديد الموقع عبر geolocator.",
        "بناء إعدادات وحدات الحرارة والرياح والضغط وحفظها عبر SharedPreferences.",
        "تصميم الواجهة: حاويات زجاجية، وتحميل متدرج، وحركة عبر flutter_animate.",
      ],
    },
    features: [
      { title: { en: "GPS location", ar: "تحديد الموقع" }, body: { en: "Weather for where you are, found automatically.", ar: "طقس مكانك الحالي، يُحدد تلقائيًا." } },
      { title: { en: "City search", ar: "البحث عن المدن" }, body: { en: "Real-time search with the Open-Meteo Geocoding API, and a list of saved cities with their local times.", ar: "بحث فوري عبر Open-Meteo Geocoding API، وقائمة بالمدن المحفوظة مع توقيتها المحلي." } },
      { title: { en: "Forecasts", ar: "التوقعات" }, body: { en: "24 hours hour by hour, and up to 16 days ahead.", ar: "24 ساعة ساعةً بساعة، وحتى 16 يومًا قادمًا." } },
      { title: { en: "Units", ar: "وحدات القياس" }, body: { en: "°C, °F or K; km/h, mph, m/s or knots; and pressure units, saved between visits.", ar: "‏°C أو °F أو K؛ وkm/h أو mph أو m/s أو العقدة؛ ووحدات الضغط، وتُحفظ بين الاستخدامات." } },
      { title: { en: "Details", ar: "التفاصيل" }, body: { en: "UV index, feels-like, humidity, wind, pressure and visibility.", ar: "مؤشر الأشعة فوق البنفسجية، والحرارة المحسوسة، والرطوبة، والرياح، والضغط، ومدى الرؤية." } },
    ],
    layers: [
      { name: { en: "Presentation", ar: "العرض" }, items: ["WeatherScreen", "SearchScreen", "CitiesListScreen", "SettingsScreen", "WeatherProvider", "SettingsProvider"] },
      { name: { en: "Domain", ar: "المجال" }, items: ["UnitSettings"] },
      { name: { en: "Data", ar: "البيانات" }, items: ["WeatherRemoteDataSource", "Weather · Hourly · Daily · City"] },
      { name: { en: "Core", ar: "النواة" }, items: ["LocationService", "Unit converters", "Open-Meteo API", "GoRouter"] },
    ],
    stack: ["Flutter", "Dart", "Provider", "GoRouter", "Open-Meteo API", "geolocator", "geocoding", "SharedPreferences", "flutter_animate", "shimmer"],
    challenges: [
      {
        problem: { en: "People read weather in different units, and they expect the app to remember their choice.", ar: "يقرأ الناس الطقس بوحدات مختلفة، ويتوقعون أن يتذكر التطبيق اختيارهم." },
        solution: { en: "Unit converters live in the core layer, and a settings provider saves the choice with SharedPreferences and applies it on every screen.", ar: "محولات الوحدات في طبقة النواة، ويحفظ Provider الإعدادات الاختيار عبر SharedPreferences ويطبقه على كل الشاشات." },
      },
      {
        problem: { en: "A weather app grows fast: location, search, forecasts and settings can turn into one big file.", ar: "يكبر تطبيق الطقس بسرعة: الموقع والبحث والتوقعات والإعدادات قد تتحول إلى ملف واحد ضخم." },
        solution: { en: "Each feature is split into data, domain and presentation folders, so a change in the API does not touch the UI.", ar: "قُسّمت كل خاصية إلى مجلدات data وdomain وpresentation، فلا يمس تغيير الواجهة البرمجية واجهةَ المستخدم." },
      },
    ],
    outcomes: [
      { value: "16", label: { en: "days of forecast", ar: "يومًا من التوقعات" } },
      { value: "24h", label: { en: "hourly forecast", ar: "توقعات بالساعة" } },
      { value: "3", label: { en: "clean layers", ar: "طبقات منفصلة" } },
    ],
    links: [
      { kind: "github", href: "https://github.com/Yosuef-Sayed/feather", label: { en: "Source on GitHub", ar: "الشيفرة على GitHub" } },
    ],
    shots: [
      phone("/images/screenshots/Feather_1.png", 423, 931, "Current weather in Giza with the hourly forecast", "الطقس الحالي في الجيزة مع التوقعات بالساعة"),
      phone("/images/screenshots/Feather_2.png", 423, 931, "7-day forecast with UV, humidity, wind and pressure", "توقعات 7 أيام مع الأشعة والرطوبة والرياح والضغط"),
      phone("/images/screenshots/Feather_3.png", 423, 931, "Saved locations with their local times", "المواقع المحفوظة مع توقيتها المحلي"),
    ],
    demo: "weather",
  },
  {
    slug: "gdg-cic-platform",
    name: "GDG CIC Platform",
    kind: { en: "Community app prototype · sole developer", ar: "نموذج أولي لتطبيق مجتمعي · مطور وحيد" },
    start: "2025-02",
    accent: "#4285F4",
    icon: { src: "/images/projects/GDG.png", w: 500, h: 500 },
    tagline: {
      en: "One app for a student tech community: accounts, news, courses and progress.",
      ar: "تطبيق واحد لمجتمع تقني طلابي: حسابات، وأخبار، ودورات، ومتابعة للتقدم.",
    },
    summary: {
      en: "A Flutter prototype I built alone for Google Developer Groups on Campus at the Canadian International College (CIC). It has account types, an announcements feed, a list of courses with details and progress screens. It uses GetX in an MVC structure, with Firebase.",
      ar: "نموذج أولي بـ Flutter بنيته وحدي لمجتمع Google Developer Groups on Campus في الكلية الكندية الدولية (CIC). يضم أنواعًا للحسابات، وموجزًا للإعلانات، وقائمة بالدورات وتفاصيلها، وشاشات لمتابعة التقدم. مبني بـ GetX بنمط MVC مع Firebase.",
    },
    context: {
      en: "I was teaching Flutter in this community at the time, and the prototype explored how members could follow announcements and tracks in one app.",
      ar: "كنت أدرّس Flutter في هذا المجتمع وقتها، وكان النموذج تجربة لكيفية متابعة الأعضاء للإعلانات والمسارات في تطبيق واحد.",
    },
    role: { en: "Sole developer · prototype", ar: "مطور وحيد · نموذج أولي" },
    responsibilities: {
      en: [
        "Designed and built every screen of the prototype.",
        "Built registration with an account type, the announcements feed, the courses list and progress screens.",
        "Organized the code with GetX in an MVC structure, with Firebase as the backend.",
      ],
      ar: [
        "تصميم وبناء كل شاشات النموذج الأولي.",
        "بناء التسجيل مع اختيار نوع الحساب، وموجز الإعلانات، وقائمة الدورات، وشاشات التقدم.",
        "تنظيم الشيفرة باستخدام GetX بنمط MVC، مع Firebase كخادم.",
      ],
    },
    features: [
      { title: { en: "Account types", ar: "أنواع الحسابات" }, body: { en: "Members choose an account type when they register.", ar: "يختار العضو نوع حسابه عند التسجيل." } },
      { title: { en: "Announcements feed", ar: "موجز الإعلانات" }, body: { en: "Community posts such as track announcements, with likes and comments.", ar: "منشورات المجتمع مثل إعلانات المسارات، مع الإعجابات والتعليقات." } },
      { title: { en: "Courses", ar: "الدورات" }, body: { en: "A searchable list of tracks with their details.", ar: "قائمة بالمسارات قابلة للبحث مع تفاصيل كل مسار." } },
      { title: { en: "Progress", ar: "التقدم" }, body: { en: "Screens to follow learning progress.", ar: "شاشات لمتابعة تقدم التعلم." } },
    ],
    layers: [
      { name: { en: "View", ar: "الواجهة" }, items: ["Welcome", "Register", "Feed", "Courses", "Progress"] },
      { name: { en: "Controller", ar: "المتحكم" }, items: ["GetX controllers", "Navigation"] },
      { name: { en: "Model", ar: "النموذج" }, items: ["Users & account types", "Posts", "Courses"] },
      { name: { en: "Backend", ar: "الخادم" }, items: ["Firebase"] },
    ],
    stack: ["Flutter", "Dart", "GetX", "MVC", "Firebase"],
    challenges: [],
    outcomes: [
      { value: "1", label: { en: "developer", ar: "مطور واحد" } },
      { value: "4", label: { en: "main areas: accounts, feed, courses, progress", ar: "أقسام رئيسية: الحسابات، والموجز، والدورات، والتقدم" } },
    ],
    links: [
      { kind: "file", href: "https://drive.google.com/file/d/1gdkrlkSvgQJUC1AEJ_3hzWXJ5Pwp4vd_/view?usp=sharing", label: { en: "Project file (Google Drive)", ar: "ملف المشروع (Google Drive)" } },
    ],
    shots: [
      phone("/images/screenshots/GDG_1.jpg", 1080, 2400, "Welcome screen of the GDG on Campus CIC app", "شاشة الترحيب في تطبيق GDG on Campus CIC"),
      phone("/images/screenshots/GDG_2.jpg", 1080, 2400, "Registration with an account type", "إنشاء حساب مع اختيار نوعه"),
      phone("/images/screenshots/GDG_3.jpg", 1080, 2400, "Announcements feed with a Flutter track post", "موجز الإعلانات مع منشور عن مسار Flutter"),
      phone("/images/screenshots/GDG_4.jpg", 1080, 2400, "Courses list with details", "قائمة الدورات مع تفاصيلها"),
    ],
  },
  {
    slug: "note-it",
    name: "Note It!",
    kind: { en: "Android note-taking app · my first app", ar: "تطبيق Android لتدوين الملاحظات · تطبيقي الأول" },
    start: "2024-10",
    end: "2025-01",
    accent: "#E3A93B",
    icon: { src: "/images/projects/NoteIt.png", w: 512, h: 512 },
    tagline: {
      en: "My first Android app: offline-first notes with folders, login, fonts and themes.",
      ar: "تطبيقي الأول على Android: ملاحظات تعمل دون اتصال، مع مجلدات وتسجيل دخول وخطوط وسمات.",
    },
    summary: {
      en: "Note It! is an offline-first notes app for Android. Notes live in folders and are stored on the device with SQLite. Users sign in with Supabase Auth and can choose fonts and themes. The second release (v1.2.0) came out in January 2025, and the APK is on the project website.",
      ar: "Note It!‎ تطبيق ملاحظات لنظام Android يعمل دون اتصال. تُنظَّم الملاحظات في مجلدات وتُحفظ على الجهاز عبر SQLite، ويسجل المستخدم دخوله عبر Supabase Auth ويختار الخطوط والسمات. صدر الإصدار الثاني (v1.2.0) في يناير 2025، وملف APK متاح على موقع المشروع.",
    },
    context: {
      en: "This was my first complete app: the project where I learned to build, publish and release a second version.",
      ar: "كان هذا أول تطبيق كامل لي: المشروع الذي تعلمت فيه البناء والنشر وإصدار نسخة ثانية.",
    },
    role: { en: "Designer and developer", ar: "التصميم والتطوير" },
    responsibilities: {
      en: [
        "Built folders and notes with local SQLite storage.",
        "Added sign in with Supabase Auth.",
        "Added font and theme settings.",
        "Published the APK and a project website on GitHub Pages.",
      ],
      ar: [
        "بناء المجلدات والملاحظات مع تخزين محلي عبر SQLite.",
        "إضافة تسجيل الدخول عبر Supabase Auth.",
        "إضافة إعدادات الخطوط والسمات.",
        "نشر ملف APK وموقع للمشروع على GitHub Pages.",
      ],
    },
    features: [
      { title: { en: "Folders", ar: "المجلدات" }, body: { en: "Notes grouped into folders such as school, work and tasks.", ar: "ملاحظات مقسمة إلى مجلدات مثل الدراسة والعمل والمهام." } },
      { title: { en: "Offline-first", ar: "يعمل دون اتصال" }, body: { en: "Everything is saved on the device with SQLite.", ar: "كل شيء يُحفظ على الجهاز عبر SQLite." } },
      { title: { en: "Accounts", ar: "الحسابات" }, body: { en: "Sign in with Supabase Auth.", ar: "تسجيل الدخول عبر Supabase Auth." } },
      { title: { en: "Fonts & themes", ar: "الخطوط والسمات" }, body: { en: "Pick the font style and theme you like.", ar: "اختر نمط الخط والسمة التي تفضلها." } },
    ],
    layers: [
      { name: { en: "UI", ar: "الواجهة" }, items: ["Folders", "Notes", "Settings"] },
      { name: { en: "Storage", ar: "التخزين" }, items: ["SQLite", "SharedPreferences"] },
      { name: { en: "Auth", ar: "الدخول" }, items: ["Supabase Auth"] },
    ],
    stack: ["Flutter", "Dart", "SQLite", "Supabase Auth", "SharedPreferences"],
    challenges: [],
    outcomes: [
      { value: "v1.2.0", label: { en: "second release", ar: "الإصدار الثاني" } },
      { value: "1st", label: { en: "complete app I shipped", ar: "أول تطبيق كامل أنشره" } },
    ],
    links: [
      { kind: "web", href: "https://yosuef-sayed.github.io/Note-It_Flutter_Application/", label: { en: "Project website", ar: "موقع المشروع" } },
      { kind: "github", href: "https://github.com/Yosuef-Sayed/Note-It_Flutter_Application", label: { en: "Repository on GitHub", ar: "المستودع على GitHub" } },
    ],
    shots: [
      phone("/images/screenshots/NoteIt_1.jpg", 1080, 2400, "Folders: school, work, diaries, private and tasks", "المجلدات: الدراسة والعمل واليوميات والخاص والمهام"),
      phone("/images/screenshots/NoteIt_3.jpg", 1080, 2400, "Notes inside the school folder", "ملاحظات داخل مجلد الدراسة"),
      phone("/images/screenshots/NoteIt_2.jpg", 1080, 2400, "Settings: choosing a font style", "الإعدادات: اختيار نمط الخط"),
    ],
    notes: [
      { en: "Cloud sync is not active in the current version.", ar: "المزامنة السحابية غير مفعلة في الإصدار الحالي." },
    ],
  },
  {
    slug: "ibwallet",
    name: "IBWallet",
    kind: { en: "Code review · IBM summer internship", ar: "مراجعة شيفرة · تدريب IBM الصيفي" },
    start: "2024-08",
    end: "2024-09",
    accent: "#7B5CF0",
    icon: { src: "/images/projects/IBWallet.png", w: 500, h: 500 },
    tagline: {
      en: "Reading, improving and presenting a Flutter banking app in my first internship.",
      ar: "قراءة تطبيق مصرفي بـ Flutter وتحسينه وعرضه في تدريبي الأول.",
    },
    summary: {
      en: "During the four-week P-TECH Summer Internship at IBM, I reviewed the source code of IBWallet, a Flutter banking app. I improved parts of the code and presented the changes and what I found to the trainer. I did not build this app from scratch.",
      ar: "خلال التدريب الصيفي لبرنامج P-TECH لدى IBM ومدته أربعة أسابيع، راجعت الشيفرة المصدرية لتطبيق IBWallet المصرفي المطوَّر بـ Flutter، وحسّنت أجزاءً منها، وعرضت التغييرات وما توصلت إليه على المدرب. لم أبنِ هذا التطبيق من الصفر.",
    },
    context: {
      en: "Reading someone else's code is a core skill. This internship was my first time doing it on a real app with a trainer reviewing my work.",
      ar: "قراءة شيفرة كتبها غيرك مهارة أساسية، وكان هذا التدريب أول مرة أمارسها على تطبيق حقيقي مع مدرب يراجع عملي.",
    },
    role: { en: "Code reviewer · intern", ar: "مراجع شيفرة · متدرب" },
    responsibilities: {
      en: [
        "Read and reviewed the app's Flutter code.",
        "Improved parts of the code.",
        "Presented the improvements and findings to the trainer.",
      ],
      ar: [
        "قراءة شيفرة التطبيق المكتوبة بـ Flutter ومراجعتها.",
        "تحسين أجزاء من الشيفرة.",
        "عرض التحسينات والنتائج على المدرب.",
      ],
    },
    features: [
      { title: { en: "Welcome & sign in", ar: "الترحيب وتسجيل الدخول" }, body: { en: "Entry screens of the app.", ar: "شاشات الدخول إلى التطبيق." } },
      { title: { en: "Wallet home", ar: "الشاشة الرئيسية للمحفظة" }, body: { en: "Balance card, send, pay and bills shortcuts, statistics and transactions.", ar: "بطاقة الرصيد، واختصارات التحويل والدفع والفواتير، والإحصاءات، والمعاملات." } },
    ],
    layers: [],
    stack: ["Flutter", "Dart", "Code review"],
    challenges: [],
    outcomes: [
      { value: "4", label: { en: "weeks at IBM", ar: "أسابيع في IBM" } },
    ],
    links: [
      { kind: "github", href: "https://github.com/Yosuef-Sayed/IBWallet", label: { en: "Repository on GitHub", ar: "المستودع على GitHub" } },
    ],
    shots: [
      phone("/images/screenshots/IBWallet_1.jpg", 1080, 2400, "IBWallet welcome screen", "شاشة الترحيب في IBWallet"),
      phone("/images/screenshots/IBWallet_2.jpg", 1080, 2400, "Sign-in screen", "شاشة تسجيل الدخول"),
      phone("/images/screenshots/IBWallet_3.jpg", 1080, 2400, "Wallet home with balance and shortcuts", "الشاشة الرئيسية مع الرصيد والاختصارات"),
    ],
  },
];

/** Public repositories without a full case study. */
export const archive = [
  {
    name: "bookly_app",
    year: "2025",
    body: {
      en: "A book app structured with Clean Architecture: Bloc/Cubit, use cases, Dio, Hive caching and get_it.",
      ar: "تطبيق كتب مبني بمعمارية Clean Architecture: ‏Bloc/Cubit، وحالات الاستخدام، وDio، وتخزين مؤقت عبر Hive، وget_it.",
    },
    stack: ["Flutter", "Bloc/Cubit", "Clean Architecture", "Dio", "Hive"],
    href: "https://github.com/Yosuef-Sayed/bookly_app",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
