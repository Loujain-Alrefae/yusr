import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: <K extends keyof typeof dict.en>(key: K) => string;
  dir: "ltr" | "rtl";
};

const dict = {
  en: {
    brand: "Yusr",
    tagline: "Smart Recruitment",
    search: "",
    langToggle: "العربية",
    nav_home: "Home",
    nav_talent: "Talent",
    nav_employers: "Employers",
    hero_title: "Your Voice is Your Credentials",
    hero_pre: "Yusr",
    hero_sub:
      "Translating local Saudi vocational skills into verified career pathways, aligned with Saudi Vision 2030's 7% unemployment reduction target and HRDF standards.",
    track_seekers_kicker: "For Job Seekers",
    track_seekers_title: "Record your story. Land the job.",
    track_seekers_desc:
      "Speak in your dialect. Our AI hears your craft, verifies your experience, and builds your professional profile.",
    track_seekers_cta: "Record Your Skills with Your Voice",
    track_employers_kicker: "For Employers",
    track_employers_title: "Hire verified Saudi vocational talent.",
    track_employers_desc:
      "Access a curated network of AI-verified Saudi tradespeople and specialists, ready to serve local corporate employers across the Kingdom.",
    track_employers_cta: "Browse Verified Saudi Vocational Talent",
    interview_title: "Voice Profile",
    tutorial_title: "Tutorial Video: How to describe yourself",
    tutorial_desc:
      "Watch the guide, then share your Name, Age, Saudi Region/City, Trade, Years of Experience, Contract Type, and Relocation preference.",
    mic_prompt: "Tell us about yourself naturally, just like you're talking to another person… Speak naturally in your everyday dialect.",
    mic_recording: "Listening…",
    mic_tap: "Tap to speak",
    mic_pause: "Pause",
    mic_resume: "Resume",
    mic_stop: "Stop",
    transcript_placeholder: "Your words will appear here as you speak…",
    upload_title: "Upload Photos/Videos of Your Work Portfolio",
    upload_desc: "Drag & drop or browse — build your visual portfolio.",
    submit: "Generate My Professional Profile",
    analyzing: "Analyzing your experience…",
    profile_verified: "Yusr Verified",
    profile_title_default: "Residential & Commercial Plumbing Systems Specialist",
    profile_contract: "Full-Time",
    profile_hard: "Hard & Technical Skills",
    profile_soft: "Soft Skills & Trust Metrics",
    profile_bio: "Professional Bio",
    profile_gallery: "Work Portfolio",
    profile_cta: "Search Available Opportunities",
    profile_merit: "AI Vocational Merit Score",
    profile_merit_desc: "Competency Match based on HRDF vocational standards",
    profile_age: "Age",
    profile_nationality: "Nationality",
    profile_location: "Location",
    profile_relocation: "Willing to relocate",
    yes: "Yes",
    opportunities_title: "Available Opportunities",
    opportunities_sub: "Curated Saudi vocational roles matched to your verified profile.",
    apply_now: "Apply Now",
    apply_success: "Application Sent Successfully!",
    footer: "Aligned with Saudi Vision 2030 · HRDF Standards",
  },
  ar: {
    brand: "يُسر",
    tagline: "للتوظيف الذكي",
    search: "",
    langToggle: "English",
    nav_home: "الرئيسية",
    nav_talent: "الكفاءات",
    nav_employers: "أصحاب العمل",
    hero_title: "صوتك هو سيرتك الذاتية",
    hero_pre: "منصة يُسر",
    hero_sub:
      "نترجم المهارات الحرفية السعودية المحلية إلى مسارات مهنية معتمدة، بما يتماشى مع مستهدف رؤية 2030 لخفض البطالة إلى 7% ومعايير صندوق هدف.",
    track_seekers_kicker: "للحرفيين",
    track_seekers_title: "احكِ قصتك، واحصل على الوظيفة",
    track_seekers_desc:
      "تحدث بلهجتك. الذكاء الاصطناعي يفهم حرفتك، ويوثق خبرتك، ويبني بطاقتك المهنية.",
    track_seekers_cta: "سجّل مهاراتك بصوتك الآن",
    track_employers_kicker: "لأصحاب العمل",
    track_employers_title: "وظّف كفاءات حرفية سعودية موثوقة",
    track_employers_desc:
      "شبكة منتقاة من الحرفيين السعوديين والمتخصصين الموثقين بالذكاء الاصطناعي، جاهزون لخدمة أصحاب العمل والشركات داخل المملكة.",
    track_employers_cta: "تصفح الكفاءات الحرفية السعودية الموثوقة",
    interview_title: "التعريف الصوتي",
    tutorial_title: "فيديو تعريفي: كيف تتحدث عن نفسك",
    tutorial_desc:
      "شاهد الفيديو ثم اذكر: الاسم، العمر، المنطقة أو المدينة، الحرفة، سنوات الخبرة، نوع العقد، والاستعداد للانتقال.",
    mic_prompt: "تحدث معنا ببساطة وعفوية، كأنك تسولف مع شخص قدامك.. تكلم بطبيعتك وبلهجتك العامية اليومية.",
    mic_recording: "يستمع…",
    mic_tap: "اضغط للتحدث",
    mic_pause: "إيقاف مؤقت",
    mic_resume: "استئناف",
    mic_stop: "إيقاف",
    transcript_placeholder: "ستظهر كلماتك هنا أثناء حديثك…",
    upload_title: "تحميل صور وفيديوهات لمعرض أعمالك السابقة",
    upload_desc: "اسحب وأفلت أو تصفح — أنشئ معرض أعمالك.",
    submit: "إنشاء بطاقتي المهنية",
    analyzing: "جاري تحليل خبراتك…",
    profile_verified: "موثق من يُسر",
    profile_title_default: "أخصائي صيانة شبكات وأنظمة السباكة",
    profile_contract: "دوام كامل",
    profile_hard: "المهارات التقنية والفنية",
    profile_soft: "المهارات الشخصية ومؤشرات الثقة",
    profile_bio: "نبذة مهنية",
    profile_gallery: "معرض الأعمال",
    profile_cta: "ابحث عن فرصة",
    profile_merit: "مؤشر الجدارة المهنية بالذكاء الاصطناعي",
    profile_merit_desc: "نسبة المطابقة الحرفية وفق معايير صندوق هدف",
    profile_age: "العمر",
    profile_nationality: "الجنسية",
    profile_location: "الموقع",
    profile_relocation: "مستعد للانتقال",
    yes: "نعم",
    opportunities_title: "الفرص المتاحة",
    opportunities_sub: "فرص مهنية سعودية مختارة تناسب بطاقتك المهنية الموثقة.",
    apply_now: "قدم الآن",
    apply_success: "تم التقديم بنجاح!",
    footer: "متماشٍ مع رؤية المملكة 2030 · معايير صندوق هدف",
  },
} as const;

const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("yusr-lang")) as Lang | null;
    if (saved === "ar" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    }
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("yusr-lang", l);
  };

  const value: Ctx = {
    lang,
    setLang,
    toggle: () => setLang(lang === "en" ? "ar" : "en"),
    t: (k) => dict[lang][k] as string,
    dir: lang === "ar" ? "rtl" : "ltr",
  };

  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}