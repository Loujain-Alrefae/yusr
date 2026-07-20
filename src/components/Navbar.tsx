import { Link } from "@tanstack/react-router";
import { Languages, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Navbar() {
  const { t, toggle, lang } = useI18n();
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-6 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <div className="relative grid h-9 w-9 place-items-center rounded-xl gradient-emerald shadow-glow-green">
            <Sparkles className="h-5 w-5 text-gold" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight">
              {t("brand")}
            </span>
            <span className="text-[10px] text-muted-foreground">{t("tagline")}</span>
          </div>
        </Link>

        <nav className="ms-auto hidden items-center gap-1 lg:flex">
          <Link to="/" className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground [&.active]:text-foreground">
            {t("nav_home")}
          </Link>
        </nav>

        <button
          onClick={toggle}
          className="ms-auto inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 text-xs font-semibold text-gold-foreground transition hover:bg-gold/20 hover:shadow-glow-gold lg:ms-0"
          aria-label="Toggle language"
        >
          <Languages className="h-4 w-4 text-gold" />
          <span>{lang === "en" ? "AR" : "EN"}</span>
        </button>
      </div>
    </header>
  );
}