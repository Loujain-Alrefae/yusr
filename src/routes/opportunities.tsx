import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, MapPin, Clock, ArrowRight, BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/Navbar";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/opportunities")({
  head: () => ({
    meta: [
      { title: "Available Opportunities — Yusr" },
      { name: "description", content: "Curated Saudi vocational job opportunities matched to your verified Yusr profile." },
    ],
  }),
  component: OpportunitiesPage,
});

type Job = {
  title: { en: string; ar: string };
  company: { en: string; ar: string };
  location: { en: string; ar: string };
  type: { en: string; ar: string };
  salary: { en: string; ar: string };
  desc: { en: string; ar: string };
};

const jobs: Job[] = [
  {
    title: { en: "Senior Plumber", ar: "سبّاك أول" },
    company: { en: "Makkah Facilities Group", ar: "مجموعة مرافق مكة" },
    location: { en: "Jeddah, Makkah Region", ar: "جدة، منطقة مكة المكرمة" },
    type: { en: "Full-Time", ar: "دوام كامل" },
    salary: { en: "SAR 5,500 – 7,500 / month", ar: "5,500 – 7,500 ريال شهرياً" },
    desc: {
      en: "Lead residential and commercial plumbing installations, mentor junior technicians, and manage on-site quality.",
      ar: "قيادة أعمال تمديد وصيانة السباكة للفلل والمنشآت التجارية، والإشراف على الفنيين وضمان الجودة في الموقع.",
    },
  },
  {
    title: { en: "Maintenance Technician", ar: "فني صيانة" },
    company: { en: "Vision Property Services", ar: "خدمات رؤية العقارية" },
    location: { en: "Makkah Region", ar: "منطقة مكة المكرمة" },
    type: { en: "Contract", ar: "عقد مؤقت" },
    salary: { en: "SAR 4,500 – 6,000 / month", ar: "4,500 – 6,000 ريال شهرياً" },
    desc: {
      en: "Handle multi-site preventive maintenance calls covering plumbing, water heaters, and drainage systems.",
      ar: "تنفيذ بلاغات الصيانة الوقائية في مواقع متعددة تشمل السباكة والسخانات وشبكات الصرف.",
    },
  },
];

function OpportunitiesPage() {
  const { t, lang } = useI18n();
  const isAr = lang === "ar";

  const apply = () => {
    toast.success(t("apply_success"));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary">
            {t("brand")} · {t("opportunities_title")}
          </span>
          <h1 className={`mt-2 text-3xl font-black sm:text-4xl ${isAr ? "font-[family-name:var(--font-display)]" : ""}`}>
            {t("opportunities_title")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {t("opportunities_sub")}
          </p>
        </div>

        <ul className="space-y-4">
          {jobs.map((job, i) => (
            <li
              key={i}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-elegant transition hover:border-primary/40 hover:shadow-glow-green sm:p-8"
            >
              <div className="flex flex-wrap items-start gap-5">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl gradient-emerald shadow-glow-green">
                  <Briefcase className="h-7 w-7 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-gold">
                    <BadgeCheck className="h-3 w-3" /> {isAr ? "موثقة من يُسر" : "Yusr Verified"}
                  </div>
                  <h2 className={`mt-2 text-xl font-bold sm:text-2xl ${isAr ? "font-[family-name:var(--font-display)]" : ""}`}>
                    {isAr ? job.title.ar : job.title.en}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    {isAr ? job.company.ar : job.company.en}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-gold" /> {isAr ? job.location.ar : job.location.en}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-gold" /> {isAr ? job.type.ar : job.type.en}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-foreground/80">{isAr ? job.salary.ar : job.salary.en}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                    {isAr ? job.desc.ar : job.desc.en}
                  </p>
                </div>
                <button
                  onClick={apply}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full gradient-gold px-5 py-2.5 text-sm font-bold text-gold-foreground shadow-glow-gold transition hover:scale-105"
                >
                  {t("apply_now")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-xs text-muted-foreground">{t("footer")}</p>
      </main>
    </div>
  );
}