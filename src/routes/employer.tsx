import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Sparkles, Search, MapPin, Briefcase, Clock, CheckCircle2, Phone, ArrowRight, Loader2, Wand2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useI18n } from "@/lib/i18n";
import { useWorkerProfile, type TradeKey, type WorkerProfile as SavedProfile } from "@/lib/profile-store";

export const Route = createFileRoute("/employer")({
  head: () => ({
    meta: [
      { title: "Employer AI Search — Yusr" },
      { name: "description", content: "Describe the worker you need — Yusr matches you with verified Saudi vocational talent instantly." },
    ],
  }),
  component: EmployerPage,
});

type Criteria = {
  job?: TradeKey;
  experience?: string;
  location?: string;
  relocation?: boolean;
  contract?: string;
};

type Worker = {
  initials: string;
  name: { en: string; ar: string };
  title: { en: string; ar: string };
  location: { en: string; ar: string };
  trade: TradeKey;
  years: number;
  skills: { en: string[]; ar: string[] };
  availability: { en: string; ar: string };
  summary: { en: string; ar: string };
  accent: "gold" | "green";
};

const MOCK_WORKERS: Worker[] = [
  {
    initials: "مع",
    name: { en: "Mohammed Al-Harbi", ar: "محمد الحربي" },
    title: { en: "Certified Electrical Systems Specialist", ar: "أخصائي أنظمة كهربائية معتمد" },
    location: { en: "Riyadh", ar: "الرياض" },
    trade: "electrician",
    years: 7,
    skills: {
      en: ["Panel & Breaker Install", "Fault Diagnosis", "Load Balancing", "Safety Compliance"],
      ar: ["تركيب اللوحات والقواطع", "تشخيص الأعطال", "توزيع الأحمال", "معايير السلامة"],
    },
    availability: { en: "Full-Time · Immediate", ar: "دوام كامل · متاح فوراً" },
    summary: {
      en: "Saudi electrician experienced in residential towers, retail branches, and preventive maintenance across Riyadh.",
      ar: "كهربائي سعودي بخبرة في الأبراج السكنية والفروع التجارية والصيانة الوقائية داخل الرياض.",
    },
    accent: "green",
  },
  {
    initials: "سا",
    name: { en: "Salem Al-Zahrani", ar: "سالم الزهراني" },
    title: { en: "Residential & Commercial Plumbing Systems Specialist", ar: "أخصائي صيانة شبكات وأنظمة السباكة" },
    location: { en: "Jeddah", ar: "جدة" },
    trade: "plumber",
    years: 9,
    skills: {
      en: ["Pipe Fitting", "Leak Detection", "Drainage Networks", "Pressure Testing"],
      ar: ["تمديد الأنابيب", "كشف التسربات", "شبكات الصرف", "اختبار الضغط"],
    },
    availability: { en: "Contract · Relocation OK", ar: "عقد · مستعد للانتقال" },
    summary: {
      en: "Saudi plumber trusted for hotels, villas, and facility maintenance projects across the Makkah region.",
      ar: "سباك سعودي موثوق لأعمال الفنادق والفلل ومشاريع صيانة المرافق في منطقة مكة.",
    },
    accent: "gold",
  },
  {
    initials: "فع",
    name: { en: "Fahad Al-Otaibi", ar: "فهد العتيبي" },
    title: { en: "Fine Carpentry & Interior Finishing Specialist", ar: "نجار تشطيبات ومطابخ متخصص" },
    location: { en: "Dammam", ar: "الدمام" },
    trade: "carpenter",
    years: 6,
    skills: {
      en: ["Custom Kitchens", "Doors & Frames", "On-Site Install", "Blueprint Reading"],
      ar: ["مطابخ حسب الطلب", "الأبواب والحلوق", "التركيب الميداني", "قراءة المخططات"],
    },
    availability: { en: "Full-Time", ar: "دوام كامل" },
    summary: {
      en: "Saudi carpenter specialized in kitchens, doors, and clean interior finishing for corporate and residential clients.",
      ar: "نجار سعودي متخصص في المطابخ والأبواب والتشطيبات الداخلية النظيفة للشركات والعملاء السكنيين.",
    },
    accent: "green",
  },
];

const TRADE_LABELS: Record<TradeKey, { en: string; ar: string }> = {
  plumber: { en: "Plumber", ar: "سباك" },
  electrician: { en: "Electrician", ar: "كهربائي" },
  carpenter: { en: "Carpenter", ar: "نجار" },
  mason: { en: "Mason", ar: "بنّاء" },
  welder: { en: "Welder", ar: "لحام" },
  mechanic: { en: "Mechanic", ar: "ميكانيكي" },
  painter: { en: "Painter", ar: "دهان" },
  ac_tech: { en: "HVAC Technician", ar: "فني تكييف" },
  general: { en: "Vocational Worker", ar: "حرفي مهني" },
};

function tradeLabel(trade: TradeKey, isAr: boolean) {
  return TRADE_LABELS[trade][isAr ? "ar" : "en"];
}

function parseQuery(q: string): Criteria {
  const s = q.toLowerCase();
  const c: Criteria = {};

  const jobs: [RegExp, TradeKey][] = [
    [/electric|كهرب/i, "electrician"],
    [/plumb|سباك|صحي/i, "plumber"],
    [/carpent|نجار|خشب|مطابخ/i, "carpenter"],
    [/mason|بنّا|بناء|بلوك/i, "mason"],
    [/welder|weld|لحام/i, "welder"],
    [/mechanic|ميكانيك|سيارات/i, "mechanic"],
    [/paint|دهان|صباغ/i, "painter"],
    [/hvac|air ?condition|تكييف|تبريد|مكيف/i, "ac_tech"],
  ];
  for (const [re, val] of jobs) if (re.test(q)) { c.job = val; break; }

  const yr = q.match(/(\d+)\s*(?:\+|years|year|سنوات|سنة)/i) || q.match(/[٠-٩]+/);
  if (yr) {
    const n = yr[1] ? parseInt(yr[1], 10) : parseInt(yr[0].replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))), 10);
    if (!isNaN(n)) c.experience = `${n}+ Years`;
  }

  const locations: [RegExp, string][] = [
    [/riyadh|رياض/i, "Riyadh"],
    [/jeddah|جدة/i, "Jeddah"],
    [/dammam|دمام/i, "Dammam"],
    [/mecca|makkah|مكة/i, "Makkah"],
    [/medina|madinah|مدينة/i, "Madinah"],
  ];
  for (const [re, val] of locations) if (re.test(q)) { c.location = val; break; }

  if (/relocat|انتقال|ينتقل|ينقل/i.test(q)) c.relocation = true;
  if (/immediate|available|فور|متاح|جاهز/i.test(s)) c.contract = "Immediate Availability";
  if (/full[- ]?time|دوام كامل/i.test(s)) c.contract = "Full-Time";
  if (/part[- ]?time|دوام جزئي/i.test(s)) c.contract = "Part-Time";
  if (/contract|عقد/i.test(s) && !c.contract) c.contract = "Contract";

  return c;
}

function scoreWorker(w: Worker, c: Criteria): number {
  let score = 0;
  if (c.job && w.trade !== c.job) return 0;
  if (c.job && w.trade === c.job) score += 8;
  if (c.experience) {
    const n = parseInt(c.experience, 10);
    if (!isNaN(n) && w.years >= n) score += 3;
  }
  if (c.location && w.location.en.toLowerCase().includes(c.location.toLowerCase())) score += 3;
  if (c.relocation && /reloc|انتقال/i.test(w.availability.en + w.availability.ar)) score += 1;
  return score || 1;
}

function buildWorkerPool(savedProfile: SavedProfile | null): Worker[] {
  if (!savedProfile || !savedProfile.trade || !savedProfile.name || !savedProfile.city || !savedProfile.title) {
    return MOCK_WORKERS;
  }
  const savedWorker = savedProfileToWorker(savedProfile);
  return [savedWorker, ...MOCK_WORKERS.filter((w) => w.name.en !== savedWorker.name.en && w.trade !== savedWorker.trade)];
}

function savedProfileToWorker(p: SavedProfile): Worker {
  return {
    initials: p.initials || "YT",
    name: p.name!,
    title: p.title!,
    location: p.city!,
    trade: p.trade!,
    years: p.years || 1,
    skills: {
      en: p.hardSkills.en.slice(0, 4),
      ar: p.hardSkills.ar.slice(0, 4),
    },
    availability: {
      en: `${p.contract?.en ?? "Available"}${p.relocation ? " · Relocation OK" : ""}`,
      ar: `${p.contract?.ar ?? "متاح"}${p.relocation ? " · مستعد للانتقال" : ""}`,
    },
    summary: p.bio,
    accent: "gold",
  };
}

function EmployerPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";
  const savedProfile = useWorkerProfile();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [criteria, setCriteria] = useState<Criteria | null>(null);
  const [results, setResults] = useState<Worker[]>(() => buildWorkerPool(savedProfile));

  useEffect(() => {
    if (!criteria && !loading) setResults(buildWorkerPool(savedProfile));
  }, [criteria, loading, savedProfile]);

  const examples = isAr
    ? [
        "كهربائي خبرته أكثر من ٥ سنوات ويستطيع الانتقال للرياض",
        "سباك لديه خبرة في صيانة الفنادق",
        "نجار متخصص في المطابخ",
        "بنّاء متاح فوراً",
      ]
    : [
        "Electrician with 5+ years, willing to relocate to Riyadh",
        "Plumber with hotel maintenance experience",
        "Carpenter specialized in kitchens",
        "Mason available immediately",
      ];

  const runSearch = (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    setCriteria(null);
    setResults([]);
    setTimeout(() => {
      const c = parseQuery(q);
      const pool = buildWorkerPool(savedProfile);
      const scored = pool
        .map((w) => ({ w, s: scoreWorker(w, c) }))
        .sort((a, b) => b.s - a.s);
      const filtered = scored.filter((x) => x.s > 0);
      setCriteria(c);
      setResults(filtered.map((x) => x.w));
      setLoading(false);
    }, 1100);
  };

  const understanding: { label: string; value: string }[] = criteria
    ? [
        criteria.job && { label: isAr ? "المهنة" : "Job", value: tradeLabel(criteria.job, isAr) },
        criteria.experience && { label: isAr ? "الخبرة" : "Experience", value: criteria.experience },
        criteria.location && { label: isAr ? "الموقع" : "Location", value: criteria.location },
        criteria.relocation && { label: isAr ? "الانتقال" : "Relocation", value: isAr ? "نعم" : "Yes" },
        criteria.contract && { label: isAr ? "العقد" : "Contract", value: criteria.contract },
      ].filter(Boolean) as { label: string; value: string }[]
    : [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Search hero */}
        <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-card p-6 shadow-elegant sm:p-10">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-primary/30 to-transparent blur-3xl" />
          <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-gradient-to-br from-gold/30 to-transparent blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              {isAr ? "بحث بالذكاء الاصطناعي" : "AI-Powered Search"}
            </span>
            <h1 className={`mt-4 text-3xl font-black leading-tight sm:text-4xl ${isAr ? "font-[family-name:var(--font-display)]" : ""}`}>
              {isAr ? "صف العامل الذي تحتاجه، ويُسر سيجده" : "Describe the worker — Yusr will find them"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              {isAr
                ? "اكتب طلبك بلغتك الطبيعية. الذكاء الاصطناعي يفهم المهنة والخبرة والموقع تلقائياً."
                : "Write naturally. Our AI extracts trade, experience, and location automatically — no filters required."}
            </p>

            <form
              onSubmit={(e) => { e.preventDefault(); runSearch(query); }}
              className="mt-6 space-y-3"
            >
              <div className="relative">
                <Wand2 className="pointer-events-none absolute top-4 h-5 w-5 text-primary start-4" />
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isAr ? "اكتب وصف العامل الذي تبحث عنه..." : "Describe the worker you're looking for..."}
                  rows={3}
                  className="w-full resize-none rounded-2xl border-2 border-border bg-background ps-12 pe-4 py-4 text-base outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {examples.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => { setQuery(ex); runSearch(ex); }}
                    className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs text-muted-foreground transition hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
                  >
                    {ex}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl gradient-emerald px-6 py-4 text-base font-bold text-primary-foreground shadow-glow-green transition hover:scale-[1.01] disabled:opacity-60 disabled:hover:scale-100 sm:w-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    {isAr ? "يحلل الذكاء الاصطناعي..." : "AI is analyzing..."}
                  </>
                ) : (
                  <>
                    <Search className="h-5 w-5" />
                    {isAr ? "ابحث بالذكاء الاصطناعي" : "Search with AI"}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* AI Understanding */}
        {loading && (
          <div className="mt-8 flex items-center justify-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-sm text-primary">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="animate-pulse">
              {isAr ? "يستمع الذكاء الاصطناعي لطلبك ويطابق أفضل الكفاءات..." : "AI is understanding your request and matching top talent..."}
            </span>
          </div>
        )}

        {!loading && criteria && (
          <section className="mt-8 animate-fade-in overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/10 via-card to-primary/5 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold">
              <Sparkles className="h-4 w-4" />
              {isAr ? "فهم الذكاء الاصطناعي" : "AI Understanding"}
            </div>
            {understanding.length ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {understanding.map((u) => (
                  <div key={u.label} className="flex items-start gap-3 rounded-xl border border-border bg-card/60 p-3 backdrop-blur-sm">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{u.label}</div>
                      <div className="text-sm font-bold text-foreground">{u.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">
                {isAr ? "لم يُستخرج معيار محدد — سنعرض أفضل الكفاءات المتاحة." : "No specific criteria extracted — showing top available talent."}
              </p>
            )}
          </section>
        )}

        {/* Results */}
        {!loading && results.length > 0 && (
          <section className="mt-8 space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-bold">
                {isAr ? `${results.length} كفاءة مطابقة` : `${results.length} matching professionals`}
              </h2>
              <span className="text-xs text-muted-foreground">
                {isAr ? "مرتبة حسب الملاءمة" : "Sorted by relevance"}
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {results.map((w, i) => (
                <article
                  key={i}
                  className="group animate-fade-in overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-green"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-lg font-black text-white ring-2 ${w.accent === "gold" ? "gradient-gold ring-gold/50" : "gradient-emerald ring-primary/40"}`}>
                      {w.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                        {w.title[isAr ? "ar" : "en"]}
                      </div>
                      <h3 className="mt-0.5 truncate text-lg font-bold">{w.name[isAr ? "ar" : "en"]}</h3>
                      <div className="mt-1 flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {w.location[isAr ? "ar" : "en"]}</span>
                        <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" /> {w.years}+ {isAr ? "سنوات" : "yrs"}</span>
                        <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {w.availability[isAr ? "ar" : "en"]}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {w.skills[isAr ? "ar" : "en"].map((s) => (
                      <span key={s} className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                        {s}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 rounded-xl border-s-2 border-gold/60 bg-gold/5 p-3 text-sm italic text-foreground/85">
                    <span className="me-1 font-bold not-italic text-gold">
                      {isAr ? "ملخص الذكاء الاصطناعي:" : "AI Summary:"}
                    </span>
                    {w.summary[isAr ? "ar" : "en"]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      to="/profile"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-primary/30 bg-secondary/50 px-4 py-2 text-xs font-semibold text-foreground transition hover:bg-primary/10 hover:text-primary"
                    >
                      {isAr ? "عرض الملف" : "View Profile"}
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </Link>
                    <button className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full gradient-emerald px-4 py-2 text-xs font-bold text-primary-foreground shadow-glow-green transition hover:scale-[1.02]">
                      <Phone className="h-3.5 w-3.5" />
                      {isAr ? "تواصل" : "Contact"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {!loading && !criteria && results.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-border p-10 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl gradient-emerald shadow-glow-green">
              <Sparkles className="h-6 w-6 text-gold" />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              {isAr ? "ابدأ بوصف من تبحث عنه أو اختر أحد الأمثلة أعلاه." : "Start by describing who you need — or tap an example above."}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}