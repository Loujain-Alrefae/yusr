import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Mic, Building2, ArrowRight, Sparkles, ShieldCheck, Globe2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { t, lang } = useI18n();
  const isAr = lang === "ar";
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,oklch(0.78_0.14_82/0.35),transparent_50%),radial-gradient(circle_at_80%_80%,oklch(0.55_0.14_155/0.4),transparent_55%)]" />
        {/* geometric lines */}
        <svg className="absolute inset-0 h-full w-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-4xl text-center text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              {t("footer")}
            </span>
            <h1
              className={`mt-6 text-4xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl ${isAr ? "font-[family-name:var(--font-display)]" : ""}`}
            >
              <span className="block text-gold">{t("hero_pre")}</span>
              <span className="block">{t("hero_title")}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t("hero_sub")}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-gold" /> Vision 2030</span>
              <span className="inline-flex items-center gap-1.5"><Globe2 className="h-4 w-4 text-gold" /> HRDF Aligned</span>
              <span className="inline-flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-gold" /> AI Verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section className="mx-auto -mt-16 max-w-7xl px-4 pb-24 sm:px-6 lg:-mt-24">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {/* Track 1: Seekers */}
          <div className="group relative overflow-hidden rounded-3xl border border-gold/30 bg-card p-8 shadow-elegant transition hover:shadow-glow-gold sm:p-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br from-gold/30 to-transparent blur-3xl" />
            <div className="relative">
              <LanternIcon />
              <span className="mt-6 inline-block text-xs font-semibold uppercase tracking-widest text-gold">
                {t("track_seekers_kicker")}
              </span>
              <h2 className={`mt-3 text-2xl font-bold leading-tight sm:text-3xl ${isAr ? "font-[family-name:var(--font-display)]" : ""}`}>
                {t("track_seekers_title")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t("track_seekers_desc")}
              </p>
              <Link
                to="/interview"
                className="mt-8 inline-flex items-center gap-2 rounded-full gradient-gold px-6 py-3.5 text-sm font-bold text-gold-foreground shadow-glow-gold transition hover:scale-[1.02]"
              >
                <Mic className="h-4 w-4" />
                {t("track_seekers_cta")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Track 2: Employers */}
          <div className="group relative overflow-hidden rounded-3xl border border-primary/30 bg-card p-8 shadow-elegant transition hover:shadow-glow-green sm:p-10">
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br from-primary/30 to-transparent blur-3xl" />
            <div className="relative">
              <div className="grid h-16 w-16 place-items-center rounded-2xl gradient-emerald shadow-glow-green">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <span className="mt-6 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
                {t("track_employers_kicker")}
              </span>
              <h2 className={`mt-3 text-2xl font-bold leading-tight sm:text-3xl ${isAr ? "font-[family-name:var(--font-display)]" : ""}`}>
                {t("track_employers_title")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t("track_employers_desc")}
              </p>
              <Link
                to="/employer"
                className="mt-8 inline-flex items-center gap-2 rounded-full gradient-emerald px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-glow-green transition hover:scale-[1.02]"
              >
                <Building2 className="h-4 w-4" />
                {t("track_employers_cta")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {t("brand")} · {t("footer")}
      </footer>
    </div>
  );
}

function LanternIcon() {
  return (
    <div className="animate-flicker grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-[oklch(0.35_0.09_160)] shadow-glow-gold ring-2 ring-gold/50">
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-gold" fill="currentColor">
        <path d="M12 2c.6 0 1 .4 1 1v1.5h2c.6 0 1 .4 1 1s-.4 1-1 1h-.4c1.3 1 2.4 2.6 2.4 4.7 0 2.4-1.3 4.4-3.2 5.5.7.4 1.2 1.2 1.2 2.1v.7c0 .8-.7 1.5-1.5 1.5h-5c-.8 0-1.5-.7-1.5-1.5v-.7c0-.9.5-1.7 1.2-2.1C6.3 15.6 5 13.6 5 11.2c0-2.1 1.1-3.7 2.4-4.7H7c-.6 0-1-.4-1-1s.4-1 1-1h2V3c0-.6.4-1 1-1h2zm-3 9.2c0 1.7 1.4 3 3 3s3-1.3 3-3-1.4-3-3-3-3 1.3-3 3z" />
      </svg>
    </div>
  );
}
