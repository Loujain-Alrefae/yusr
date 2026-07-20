import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, MapPin, Globe, Calendar, Briefcase, Search, MessageCircle, Star, Clock, Users, Gauge, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Competency Profile — Yusr" },
      { name: "description", content: "AI-verified competency profile: skills, experience, portfolio, and trust metrics for vocational talent." },
    ],
  }),
  component: ProfilePage,
});

const hardSkillsEn = ["Pipe Fitting & Installation", "Leak Detection & Repair", "Water Heater Systems", "Drainage & Sewage Networks", "Pressure Testing", "Preventive Maintenance"];
const hardSkillsAr = ["تركيب وتمديد الأنابيب", "كشف وإصلاح التسربات", "أنظمة السخانات", "شبكات الصرف الصحي", "اختبار الضغط", "الصيانة الوقائية"];
const softEn = [
  { icon: Clock, text: "Punctual — reliable on-time attendance across residential and commercial call-outs." },
  { icon: Users, text: "Trusted reputation among Jeddah households, contractors, and property managers." },
  { icon: MessageCircle, text: "Clear communicator in Saudi Arabic dialect, comfortable explaining fixes to clients." },
  { icon: Star, text: "Known for clean, long-lasting workmanship on complex plumbing jobs." },
];
const softAr = [
  { icon: Clock, text: "الالتزام بالمواعيد في البلاغات السكنية والتجارية." },
  { icon: Users, text: "سمعة موثوقة بين أهالي جدة والمقاولين وملاك العقارات." },
  { icon: MessageCircle, text: "تواصل واضح باللهجة السعودية وشرح مبسط للعملاء." },
  { icon: Star, text: "يشتهر بإتقان الأعمال المعقدة بجودة تدوم طويلاً." },
];

function ProfilePage() {
  const { t, lang } = useI18n();
  const isAr = lang === "ar";
  const hard = isAr ? hardSkillsAr : hardSkillsEn;
  const soft = isAr ? softAr : softEn;

  const bio = isAr
    ? "أبو أحمد، سبّاك سعودي من جدة بخبرة ميدانية تتجاوز 10 سنوات في تمديد وصيانة شبكات المياه والصرف الصحي وأنظمة السخانات للفلل والمنشآت التجارية. معروف بدقته والتزامه، ومستعد للانتقال داخل منطقة مكة المكرمة لخدمة المقاولين وأصحاب العقارات."
    : "Abu Ahmed is a Saudi plumber from Jeddah with over 10 years of hands-on experience installing and maintaining water networks, drainage systems, and water heaters across villas and commercial sites. Known for meticulous, reliable workmanship and willing to relocate within the Makkah region to serve contractors and property owners.";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Card */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-elegant">
          {/* header band */}
          <div className="relative gradient-hero p-6 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,oklch(0.78_0.14_82/0.4),transparent_60%)]" />
            <div className="relative flex flex-wrap items-start gap-5">
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-white/10 text-3xl font-black text-white ring-2 ring-gold/60 backdrop-blur-md">
                {isAr ? "أ" : "AA"}
              </div>
              <div className="min-w-0 flex-1 text-white">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/90 px-3 py-1 text-xs font-bold text-gold-foreground shadow-glow-gold">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {t("profile_verified")}
                </div>
                <h1 className={`mt-3 text-2xl font-black leading-tight sm:text-3xl ${isAr ? "font-[family-name:var(--font-display)]" : ""}`}>
                  {isAr ? "أخصائي صيانة شبكات وأنظمة السباكة" : "Residential & Commercial Plumbing Systems Specialist"}
                </h1>
                <p className="mt-1 text-sm text-white/80">
                  {isAr ? "أبو أحمد" : "Abu Ahmed"}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/85">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-gold" /> {t("profile_age")}: 32</span>
                  <span className="inline-flex items-center gap-1.5"><Globe className="h-3.5 w-3.5 text-gold" /> {t("profile_nationality")}: {isAr ? "سعودي" : "Saudi"}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-gold" /> {t("profile_location")}: {isAr ? "جدة" : "Jeddah"}</span>
                  <span className="inline-flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5 text-gold" /> {t("profile_relocation")}: {isAr ? "نعم — داخل منطقة مكة المكرمة" : "Yes — within Makkah region"}</span>
                </div>
                <div className="mt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-white/10 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-md">
                    <Briefcase className="h-3.5 w-3.5" />
                    {t("profile_contract")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* body */}
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <section>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary">
                    <Gauge className="h-4 w-4" />
                    {t("profile_merit")}
                  </h2>
                  <span className="text-2xl font-black text-gold">95%</span>
                </div>
                <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full gradient-gold shadow-glow-gold transition-all"
                    style={{ width: "95%" }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{t("profile_merit_desc")}</p>
              </section>

              <section>
                <h2 className="text-sm font-bold uppercase tracking-widest text-primary">{t("profile_hard")}</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {hard.map((s, i) => (
                    <span
                      key={s}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                        i % 3 === 0
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : i % 3 === 1
                            ? "border-gold/40 bg-gold/10 text-gold"
                            : "border-accent-foreground/20 bg-accent text-accent-foreground"
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-sm font-bold uppercase tracking-widest text-primary">{t("profile_soft")}</h2>
                <ul className="mt-3 space-y-3">
                  {soft.map(({ icon: Icon, text }, i) => (
                    <li key={i} className="flex gap-3 rounded-xl bg-secondary/50 p-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold/20 text-gold">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm text-foreground/90">{text}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-sm font-bold uppercase tracking-widest text-primary">{t("profile_bio")}</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">{bio}</p>
              </section>
            </div>

            <aside>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary">{t("profile_gallery")}</h2>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square overflow-hidden rounded-xl border border-border bg-gradient-to-br from-secondary via-muted to-accent/40"
                  >
                    <div className="h-full w-full bg-[radial-gradient(circle_at_30%_30%,oklch(0.78_0.14_82/0.3),transparent_60%),radial-gradient(circle_at_70%_70%,oklch(0.48_0.13_155/0.3),transparent_60%)]" />
                  </div>
                ))}
              </div>
            </aside>
          </div>

          {/* footer CTA */}
          <div className="border-t border-border bg-secondary/30 p-6 sm:p-8">
            <Link
              to="/opportunities"
              className="flex w-full items-center justify-center gap-3 rounded-2xl gradient-emerald px-6 py-5 text-base font-bold text-primary-foreground shadow-glow-green transition hover:scale-[1.01] sm:text-lg"
            >
              <Search className="h-5 w-5" />
              {t("profile_cta")}
              <ArrowRight className="h-5 w-5 rtl:rotate-180" />
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">{t("footer")}</p>
      </main>
    </div>
  );
}