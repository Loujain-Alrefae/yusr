import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, MapPin, Globe, Calendar, Briefcase, Search, MessageCircle, Star, Clock, Users, Gauge, ArrowRight, Mic } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useI18n } from "@/lib/i18n";
import { useWorkerProfile } from "@/lib/profile-store";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Competency Profile — Yusr" },
      { name: "description", content: "AI-verified competency profile: skills, experience, portfolio, and trust metrics for vocational talent." },
    ],
  }),
  component: ProfilePage,
});

const SOFT_ICONS = [Clock, Users, MessageCircle, Star];

function ProfilePage() {
  const { t, lang } = useI18n();
  const isAr = lang === "ar";
  const profile = useWorkerProfile();

  if (!profile) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto grid max-w-2xl place-items-center px-4 py-24 text-center">
          <div className="rounded-3xl border border-border bg-card p-10 shadow-elegant">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl gradient-emerald shadow-glow-green">
              <Mic className="h-8 w-8 text-white" />
            </div>
            <h1 className="mt-6 text-2xl font-black">
              {isAr ? "لا توجد بطاقة تعريفية بعد" : "No profile yet"}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {isAr
                ? "سجّل تعريفك الصوتي أولاً لإنشاء بطاقتك المهنية الحقيقية."
                : "Record your voice profile first — your ID card is generated from what you say."}
            </p>
            <Link
              to="/interview"
              className="mt-6 inline-flex items-center gap-2 rounded-full gradient-emerald px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow-green transition hover:scale-105"
            >
              <Mic className="h-4 w-4" />
              {isAr ? "ابدأ التعريف الصوتي" : "Start Voice Profile"}
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const l = isAr ? "ar" : "en";
  const notMentioned = isAr ? "لم يذكر" : "Not mentioned";
  const hard = profile.hardSkills[l];
  const soft = profile.softSkills[l].map((text, i) => ({ icon: SOFT_ICONS[i % SOFT_ICONS.length], text }));
  const bio = profile.bio[l];
  const name = profile.name ? profile.name[l] : notMentioned;
  const title = profile.title ? profile.title[l] : notMentioned;
  const city = profile.city ? profile.city[l] : notMentioned;
  const contract = profile.contract ? profile.contract[l] : null;
  const nationality = profile.nationality ? profile.nationality[l] : notMentioned;
  const hasNationality = !!profile.nationality;
  const hasCity = !!profile.city;
  const hasRelocation = profile.relocationMentioned;
  const hasYears = profile.years > 0;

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
                {profile.initials || (isAr ? "ي" : "Y")}
              </div>
              <div className="min-w-0 flex-1 text-white">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/90 px-3 py-1 text-xs font-bold text-gold-foreground shadow-glow-gold">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {t("profile_verified")}
                </div>
                <h1 className={`mt-3 text-2xl font-black leading-tight sm:text-3xl ${isAr ? "font-[family-name:var(--font-display)]" : ""}`}>
                  {title}
                </h1>
                <p className="mt-1 text-sm text-white/80">
                  {name}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/85">
                  {profile.age && (
                    <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-gold" /> {t("profile_age")}: {profile.age}</span>
                  )}
                  {hasNationality && (
                    <span className="inline-flex items-center gap-1.5"><Globe className="h-3.5 w-3.5 text-gold" /> {t("profile_nationality")}: {nationality}</span>
                  )}
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-gold" /> {t("profile_location")}: {hasCity ? city : notMentioned}</span>
                  {hasRelocation && (
                    <span className="inline-flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5 text-gold" /> {t("profile_relocation")}: {profile.relocation ? (isAr ? "نعم" : "Yes") : (isAr ? "لا" : "No")}</span>
                  )}
                </div>
                <div className="mt-4">
                  {contract && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-white/10 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-md">
                      <Briefcase className="h-3.5 w-3.5" />
                      {contract}
                    </span>
                  )}
                  {hasYears && (
                    <span className="ms-2 inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-white/10 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-md">
                      <Clock className="h-3.5 w-3.5" />
                      {profile.years}+ {isAr ? "سنوات خبرة" : "yrs experience"}
                    </span>
                  )}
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
                  <span className="text-2xl font-black text-gold">{profile.merit}%</span>
                </div>
                <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full gradient-gold shadow-glow-gold transition-all"
                    style={{ width: `${profile.merit}%` }}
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
                {profile.transcript && (
                  <details className="mt-4 rounded-xl border border-border bg-secondary/30 p-3 text-sm">
                    <summary className="cursor-pointer text-xs font-semibold uppercase tracking-widest text-primary">
                      {isAr ? "النص المسجّل" : "Voice Transcript"}
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/80">{profile.transcript}</p>
                  </details>
                )}
              </section>
            </div>

            <aside>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary">{t("profile_gallery")}</h2>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(profile.portfolioFiles.length > 0
                  ? profile.portfolioFiles.slice(0, 6)
                  : Array.from({ length: 6 }).map(() => "")
                ).map((name, i) => (
                  <div
                    key={i}
                    className="relative aspect-square overflow-hidden rounded-xl border border-border bg-gradient-to-br from-secondary via-muted to-accent/40"
                  >
                    <div className="h-full w-full bg-[radial-gradient(circle_at_30%_30%,oklch(0.78_0.14_82/0.3),transparent_60%),radial-gradient(circle_at_70%_70%,oklch(0.48_0.13_155/0.3),transparent_60%)]" />
                    {name && (
                      <span className="absolute inset-x-1 bottom-1 truncate rounded-md bg-black/40 px-1.5 py-0.5 text-[10px] text-white">
                        {name}
                      </span>
                    )}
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