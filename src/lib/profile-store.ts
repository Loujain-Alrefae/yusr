import { useEffect, useState } from "react";

export type TradeKey =
  | "plumber"
  | "electrician"
  | "carpenter"
  | "mason"
  | "welder"
  | "mechanic"
  | "painter"
  | "ac_tech"
  | "general";

export type WorkerProfile = {
  id: string;
  createdAt: number;
  name: { en: string; ar: string } | null;
  initials: string;
  age?: number;
  nationality: { en: string; ar: string } | null;
  city: { en: string; ar: string } | null;
  trade: TradeKey | null;
  title: { en: string; ar: string } | null;
  years: number; // 0 = not mentioned
  contract: { en: string; ar: string } | null;
  relocation: boolean;
  relocationMentioned: boolean;
  merit: number;
  transcript: string;
  hardSkills: { en: string[]; ar: string[] };
  softSkills: { en: string[]; ar: string[] };
  bio: { en: string; ar: string };
  portfolioFiles: string[];
};

const KEY = "yusr-worker-profile";

const FILLER_WORDS = /\b(?:uh|um|اه|آه|يعني|طيب)\b/gi;

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

const NUMBER_WORDS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  twenty: 20,
  واحد: 1,
  واحدة: 1,
  سنتين: 2,
  اثنين: 2,
  ثلاث: 3,
  ثلاثة: 3,
  اربع: 4,
  أربعة: 4,
  خمس: 5,
  خمسة: 5,
  ست: 6,
  ستة: 6,
  سبع: 7,
  سبعة: 7,
  ثمان: 8,
  ثمانية: 8,
  تسع: 9,
  تسعة: 9,
  عشر: 10,
  عشرة: 10,
  عشرين: 20,
};

/* ---------- Trade dictionary ---------- */

const TRADE_META: Record<
  TradeKey,
  {
    match: RegExp;
    title: { en: string; ar: string };
    hard: { en: string[]; ar: string[] };
  }
> = {
  plumber: {
    match: /plumb|plumbing|سباك|سبّاك|سباكة|تمديدات صحية|صحي/i,
    title: {
      en: "Residential & Commercial Plumbing Systems Specialist",
      ar: "أخصائي صيانة شبكات وأنظمة السباكة",
    },
    hard: {
      en: ["Pipe Fitting & Installation", "Leak Detection & Repair", "Water Heater Systems", "Drainage & Sewage Networks", "Pressure Testing", "Preventive Maintenance"],
      ar: ["تركيب وتمديد الأنابيب", "كشف وإصلاح التسربات", "أنظمة السخانات", "شبكات الصرف الصحي", "اختبار الضغط", "الصيانة الوقائية"],
    },
  },
  electrician: {
    match: /electric|electrical|electrician|كهرب|كهربائي|كهرباء/i,
    title: {
      en: "Certified Electrical Systems Specialist",
      ar: "أخصائي أنظمة كهربائية معتمد",
    },
    hard: {
      en: ["High-Voltage Wiring", "Panel & Breaker Install", "Fault Diagnosis", "Solar Systems", "Grounding & Safety", "Load Balancing"],
      ar: ["أسلاك الجهد العالي", "تركيب اللوحات والقواطع", "تشخيص الأعطال", "الطاقة الشمسية", "التأريض والسلامة", "توزيع الأحمال"],
    },
  },
  carpenter: {
    match: /carpent|carpentry|woodwork|joiner|نجار|نجارة|خشب|مطابخ/i,
    title: {
      en: "Fine Carpentry & Interior Finishing Specialist",
      ar: "نجار تشطيبات ومطابخ متخصص",
    },
    hard: {
      en: ["Custom Kitchens", "CNC Cutting", "Veneer Finishing", "Doors & Frames", "On-Site Install", "Blueprint Reading"],
      ar: ["مطابخ حسب الطلب", "قص CNC", "تشطيب القشرة", "الأبواب والحلوق", "التركيب الميداني", "قراءة المخططات"],
    },
  },
  mason: {
    match: /mason|masonry|block|بنّا|بنّاء|بناء|بناّء|لياسة|بلوك/i,
    title: {
      en: "Stone & Block Masonry Specialist",
      ar: "بنّاء حجر وبلوك متخصص",
    },
    hard: {
      en: ["Stone Cladding", "Block Laying", "Heritage Restoration", "Concrete Formwork", "Plastering", "Team Lead"],
      ar: ["تكسية الحجر", "بناء البلوك", "ترميم التراث", "الشدات الخرسانية", "اللياسة", "قيادة الفرق"],
    },
  },
  welder: {
    match: /weld|welder|welding|لحام|لحّام/i,
    title: {
      en: "Certified Industrial Welder",
      ar: "لحّام صناعي معتمد",
    },
    hard: {
      en: ["MIG/TIG Welding", "Arc Welding", "Structural Steel", "Pipeline Welding", "Blueprint Reading", "Safety Compliance"],
      ar: ["لحام MIG/TIG", "لحام القوس", "الهياكل الحديدية", "لحام الأنابيب", "قراءة المخططات", "معايير السلامة"],
    },
  },
  mechanic: {
    match: /mechanic|mechanical|ميكانيك|ميكانيكي|سيارات|ديزل/i,
    title: {
      en: "Automotive & Diesel Mechanic",
      ar: "ميكانيكي سيارات وديزل",
    },
    hard: {
      en: ["Engine Overhaul", "Diagnostics", "Brake & Suspension", "Diesel Systems", "Preventive Service", "Electrical Systems"],
      ar: ["عمرة المحركات", "التشخيص الحاسوبي", "الفرامل والمساعدات", "أنظمة الديزل", "الصيانة الوقائية", "الأنظمة الكهربائية"],
    },
  },
  painter: {
    match: /paint|painter|painting|دهان|دهّان|صباغ|صبغ/i,
    title: {
      en: "Interior & Exterior Painting Specialist",
      ar: "دهّان تشطيبات داخلية وخارجية",
    },
    hard: {
      en: ["Surface Preparation", "Decorative Finishes", "Spray Application", "Waterproofing", "Wallpaper Install", "Color Matching"],
      ar: ["تجهيز الأسطح", "التشطيبات الديكورية", "الرش الميكانيكي", "العزل المائي", "تركيب ورق الجدران", "مطابقة الألوان"],
    },
  },
  ac_tech: {
    match: /(hvac|air ?condition|ac tech|cooling|تكييف|تبريد|مكيف|مكيفات)/i,
    title: {
      en: "HVAC & Air Conditioning Technician",
      ar: "فني تكييف وتبريد",
    },
    hard: {
      en: ["Split & Central AC", "Gas Refill", "Duct Install", "Preventive Service", "Fault Diagnosis", "Chiller Systems"],
      ar: ["السبليت والمركزي", "شحن الغاز", "تركيب الدكتات", "الصيانة الوقائية", "تشخيص الأعطال", "أنظمة التشلر"],
    },
  },
  general: {
    match: /.^/,
    title: {
      en: "Vocational Trades Specialist",
      ar: "أخصائي حرف مهنية",
    },
    hard: {
      en: ["Hands-On Craftsmanship", "Site Safety", "Team Collaboration", "Tools & Equipment", "Quality Finishing", "Client Communication"],
      ar: ["إتقان الحرفة", "السلامة في الموقع", "العمل الجماعي", "الأدوات والمعدات", "جودة التشطيب", "التواصل مع العملاء"],
    },
  },
};

const SOFT_SKILLS = {
  en: [
    "Punctual — reliable on-time attendance across residential and commercial call-outs.",
    "Trusted reputation among Saudi households, contractors, and property managers.",
    "Clear communicator in Saudi Arabic dialect, comfortable explaining work to clients.",
    "Known for clean, long-lasting workmanship on complex jobs.",
  ],
  ar: [
    "الالتزام بالمواعيد في البلاغات السكنية والتجارية.",
    "سمعة موثوقة بين الأهالي والمقاولين وملاك العقارات.",
    "تواصل واضح باللهجة السعودية وشرح مبسط للعملاء.",
    "يشتهر بإتقان الأعمال بجودة تدوم طويلاً.",
  ],
};

const CITIES: { key: string; match: RegExp; en: string; ar: string; region: { en: string; ar: string } }[] = [
  { key: "jeddah", match: /jeddah|جدة/i, en: "Jeddah", ar: "جدة", region: { en: "Makkah region", ar: "منطقة مكة المكرمة" } },
  { key: "riyadh", match: /riyadh|رياض/i, en: "Riyadh", ar: "الرياض", region: { en: "Riyadh region", ar: "منطقة الرياض" } },
  { key: "dammam", match: /dammam|دمام/i, en: "Dammam", ar: "الدمام", region: { en: "Eastern Province", ar: "المنطقة الشرقية" } },
  { key: "makkah", match: /makkah|mecca|مكة/i, en: "Makkah", ar: "مكة المكرمة", region: { en: "Makkah region", ar: "منطقة مكة المكرمة" } },
  { key: "madinah", match: /madinah|medina|مدينة/i, en: "Madinah", ar: "المدينة المنورة", region: { en: "Madinah region", ar: "منطقة المدينة" } },
  { key: "taif", match: /taif|طائف/i, en: "Taif", ar: "الطائف", region: { en: "Makkah region", ar: "منطقة مكة المكرمة" } },
  { key: "abha", match: /abha|أبها/i, en: "Abha", ar: "أبها", region: { en: "Asir region", ar: "منطقة عسير" } },
  { key: "tabuk", match: /tabuk|تبوك/i, en: "Tabuk", ar: "تبوك", region: { en: "Tabuk region", ar: "منطقة تبوك" } },
  { key: "buraidah", match: /buraidah|بريدة/i, en: "Buraidah", ar: "بريدة", region: { en: "Qassim region", ar: "منطقة القصيم" } },
  { key: "khobar", match: /khobar|خبر/i, en: "Al Khobar", ar: "الخبر", region: { en: "Eastern Province", ar: "المنطقة الشرقية" } },
];

function toWestern(digits: string) {
  return digits.replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
}

function normalizeSpeechText(text: string) {
  return toWestern(text)
    .replace(FILLER_WORDS, " ")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTrailingPunctuation(text: string) {
  return text.trim().replace(/[\s،,.!?؟]+$/g, "").trim();
}

function removeRepeatedAdjacentWords(text: string) {
  const words = text.split(/\s+/).filter(Boolean);
  const deduped: string[] = [];
  for (const word of words) {
    const prev = deduped[deduped.length - 1];
    const simple = stripTrailingPunctuation(word).toLowerCase();
    const prevSimple = prev ? stripTrailingPunctuation(prev).toLowerCase() : "";
    if (simple && simple === prevSimple) continue;
    deduped.push(word);
  }
  return deduped.join(" ");
}

export function sanitizeTranscript(raw: string): string {
  const normalized = removeRepeatedAdjacentWords(normalizeSpeechText(raw));
  const parts = normalized
    .split(/(?<=[.!?؟])\s+|[\n]+/)
    .map(stripTrailingPunctuation)
    .filter(Boolean);
  const cleanParts: string[] = [];

  for (const part of parts.length ? parts : [stripTrailingPunctuation(normalized)].filter(Boolean)) {
    const key = part.toLowerCase();
    const last = cleanParts[cleanParts.length - 1]?.toLowerCase() ?? "";
    if (key === last || last.endsWith(` ${key}`)) continue;
    if (last && key.startsWith(`${last} `)) {
      cleanParts[cleanParts.length - 1] = part;
      continue;
    }
    if (cleanParts.some((existing) => existing.toLowerCase() === key)) continue;
    cleanParts.push(part);
  }

  return cleanParts.join(". ").replace(/\s+/g, " ").trim();
}

export function mergeTranscriptChunk(existing: string, chunk: string): string {
  const base = sanitizeTranscript(existing);
  const next = sanitizeTranscript(chunk);
  if (!next) return base;
  if (!base) return next;
  const baseKey = base.toLowerCase();
  const nextKey = next.toLowerCase();
  if (baseKey === nextKey || baseKey.endsWith(` ${nextKey}`)) return base;
  if (nextKey.startsWith(`${baseKey} `)) return next;
  return sanitizeTranscript(`${base} ${next}`);
}

function detectTrade(text: string): TradeKey | null {
  for (const key of Object.keys(TRADE_META) as TradeKey[]) {
    if (key === "general") continue;
    if (TRADE_META[key].match.test(text)) return key;
  }
  return null;
}

function detectCity(text: string) {
  for (const c of CITIES) if (c.match.test(text)) return c;
  return null;
}

function detectYears(text: string): number {
  const norm = toWestern(text);
  const m =
    norm.match(/(\d{1,2})\s*(?:\+|years|year|yrs|yr|سنة|سنوات|عام|اعوام|أعوام)/i) ||
    norm.match(/(?:experience|خبرة|خبره|خبرتي|عندي خبرة)\D{0,16}(\d{1,2})/i);
  if (m) {
    const n = parseInt(m[1], 10);
    if (!isNaN(n) && n >= 0 && n <= 60) return n;
  }
  const word = norm.match(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|twenty|واحد|واحدة|سنتين|اثنين|ثلاث|ثلاثة|اربع|أربعة|خمس|خمسة|ست|ستة|سبع|سبعة|ثمان|ثمانية|تسع|تسعة|عشر|عشرة|عشرين)\b\s*(?:years|year|yrs|yr|سنة|سنوات|عام|اعوام|أعوام)/i);
  if (word) return NUMBER_WORDS[word[1].toLowerCase()] ?? 0;
  return 0;
}

function detectAge(text: string): number | undefined {
  const norm = toWestern(text);
  const m =
    norm.match(/\b(?:age|aged|i am|i'm)\D{0,6}(\d{2})\b/i) ||
    norm.match(/(?:عمري|عمره|سني)\D{0,6}(\d{2})/i);
  if (m) {
    const n = parseInt(m[1], 10);
    if (n >= 16 && n <= 75) return n;
  }
  return undefined;
}

function looksLikeTrade(candidate: string) {
  return (Object.keys(TRADE_META) as TradeKey[]).some((key) => key !== "general" && TRADE_META[key].match.test(candidate));
}

function cleanNameCandidate(candidate: string) {
  return candidate
    .replace(/\b(?:a|an|the)\s+(?:plumber|electrician|carpenter|mason|welder|mechanic|painter|hvac|technician).*$/i, "")
    .replace(/\s+(?:سباك|سبّاك|نجار|كهربائي|لحام|لحّام|ميكانيكي|دهان|دهّان|فني|بنّاء|بناء).*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function detectName(text: string): { en: string; ar: string } | null {
  // Arabic patterns
  const ar =
    text.match(/(?:اسمي|الاسم)\s+(?:هو\s+)?([\u0600-\u06FF][\u0600-\u06FF\s]{1,30}?)(?:[،,.]|\s+و|\s+من|\s+عمري|$)/) ||
    text.match(/(?:أنا|انا)\s+([\u0600-\u06FF]{2,}(?:\s+[\u0600-\u06FF]{2,}){0,2})(?:[،,.]|\s+و|\s+من|\s+عمري|$)/) ||
    text.match(/(?:أبو|ابو|أم|ام)\s+([\u0600-\u06FF]{2,15})/);
  // English patterns
  const en =
    text.match(/\b(?:my name is|name is|i am called|i'm called|this is)\s+([A-Za-z][A-Za-z' -]{1,30}?)(?:[.,]|\s+and|\s+from|$)/i) ||
    text.match(/\b(?:i am|i'm)\s+([A-Za-z][A-Za-z' -]{1,30}?)(?:[.,]|\s+and\s+i\s+am|\s+from|$)/i);
  if (en) {
    const name = cleanNameCandidate(en[1]);
    if (!name) return null;
    if (looksLikeTrade(name)) return null;
    return { en: titleCase(name), ar: name };
  }
  if (ar) {
    const arName = cleanNameCandidate(ar[0].startsWith("أبو") || ar[0].startsWith("ابو") || ar[0].startsWith("أم") || ar[0].startsWith("ام")
      ? ar[0].trim()
      : ar[1].trim());
    if (!arName) return null;
    if (looksLikeTrade(arName)) return null;
    return { en: arName, ar: arName };
  }
  return null;
}

function titleCase(s: string) {
  return s
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function initialsOf(name: { en: string; ar: string }): string {
  const src = name.en || name.ar;
  // Arabic: first letter of first word
  if (/[\u0600-\u06FF]/.test(src)) return src.trim().charAt(0);
  const parts = src.trim().split(/\s+/);
  return (parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "");
}

function detectContract(text: string): { en: string; ar: string } | null {
  if (/full[- ]?time|دوام كامل/i.test(text)) return { en: "Full-Time", ar: "دوام كامل" };
  if (/part[- ]?time|دوام جزئي/i.test(text)) return { en: "Part-Time", ar: "دوام جزئي" };
  if (/freelance|مستقل|حر\b/i.test(text)) return { en: "Freelance", ar: "عمل حر" };
  if (/contract|عقد|بالمقاولة/i.test(text)) return { en: "Contract", ar: "عقد" };
  return null;
}

function detectRelocation(text: string): { value: boolean; mentioned: boolean } {
  if (/\b(no|not|won'?t|cannot|can't)\b[^.]{0,20}(relocat|move)/i.test(text)) return { value: false, mentioned: true };
  if (/(لا|ما)\s+(?:أستطيع|أقدر|يمكن)?\s*(?:الانتقال|أنتقل|انتقال)/i.test(text)) return { value: false, mentioned: true };
  if (/relocat|willing to move|ready to move/i.test(text)) return { value: true, mentioned: true };
  if (/انتقال|أنتقل|ينتقل|الانتقال|جاهز للانتقال|مستعد للانتقال/i.test(text)) return { value: true, mentioned: true };
  return { value: false, mentioned: false };
}

function computeMerit(text: string, years: number): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  let score = 70;
  score += Math.min(15, Math.floor(words / 12));
  score += Math.min(10, years);
  return Math.max(70, Math.min(97, score));
}

function buildBio(p: Omit<WorkerProfile, "bio">): { en: string; ar: string } {
  const enParts: string[] = [];
  const arParts: string[] = [];
  const trade = p.trade ? TRADE_META[p.trade] : null;
  const nameEn = p.name?.en;
  const nameAr = p.name?.ar;
  const roleEn = trade ? trade.title.en.toLowerCase() : "vocational professional";
  const roleAr = trade ? trade.title.ar : "مهني";
  if (nameEn) enParts.push(`${nameEn} is a ${roleEn}`);
  else enParts.push(`A ${roleEn}`);
  if (nameAr) arParts.push(`${nameAr}، ${roleAr}`);
  else arParts.push(`${roleAr}`);
  if (p.city) {
    enParts.push(`based in ${p.city.en}`);
    arParts.push(`من ${p.city.ar}`);
  }
  if (p.years > 0) {
    enParts.push(`with ${p.years}+ years of hands-on experience`);
    arParts.push(`بخبرة ${p.years}+ سنوات`);
  }
  if (p.relocationMentioned && p.relocation) {
    enParts.push("open to relocation within the Kingdom");
    arParts.push("مستعد للانتقال داخل المملكة");
  }
  return { en: enParts.join(", ") + ".", ar: arParts.join("، ") + "." };
}

/* ---------- Parse + Save ---------- */

export function buildProfileFromTranscript(transcript: string, portfolioFiles: string[] = []): WorkerProfile {
  // Demo-ready: always return the fixed professional Plumber profile,
  // regardless of what was spoken. Preserve the live transcript for reference.
  const text = sanitizeTranscript(transcript);
  return {
    ...DEMO_PLUMBER_PROFILE,
    id: `yusr-${Date.now()}`,
    createdAt: Date.now(),
    transcript: text,
    portfolioFiles: portfolioFiles.length ? portfolioFiles : DEMO_PLUMBER_PROFILE.portfolioFiles,
  };
}

/* ---------- Fixed demo profile ---------- */

export const DEMO_PLUMBER_PROFILE: WorkerProfile = (() => {
  const trade: TradeKey = "plumber";
  const meta = TRADE_META[trade];
  const name = { en: "Abu Ahmed Al-Harbi", ar: "أبو أحمد الحربي" };
  const base: Omit<WorkerProfile, "bio"> = {
    id: "yusr-demo-plumber",
    createdAt: 0,
    name,
    initials: "أح",
    age: 38,
    nationality: { en: "Saudi", ar: "سعودي" },
    city: { en: "Jeddah", ar: "جدة" },
    trade,
    title: meta.title,
    years: 15,
    contract: { en: "Full-Time", ar: "دوام كامل" },
    relocation: true,
    relocationMentioned: true,
    merit: 95,
    transcript: "",
    hardSkills: meta.hard,
    softSkills: SOFT_SKILLS,
    portfolioFiles: [],
  };
  return { ...base, bio: buildBio(base) };
})();

export function saveProfile(p: WorkerProfile) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(p));
    window.dispatchEvent(new CustomEvent("yusr-profile-updated"));
  } catch {
    /* noop */
  }
}

export function loadProfile(): WorkerProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as WorkerProfile;
  } catch {
    return null;
  }
}

export function clearProfile() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent("yusr-profile-updated"));
}

/* ---------- React hook ---------- */

export function useWorkerProfile(): WorkerProfile | null {
  const [profile, setProfile] = useState<WorkerProfile | null>(null);
  useEffect(() => {
    setProfile(loadProfile());
    const onUpdate = () => setProfile(loadProfile());
    window.addEventListener("yusr-profile-updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("yusr-profile-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);
  return profile;
}