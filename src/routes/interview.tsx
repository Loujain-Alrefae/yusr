import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Mic, Play, UploadCloud, ArrowRight, X, Pause, Square, Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useI18n } from "@/lib/i18n";
import { buildProfileFromTranscript, saveProfile } from "@/lib/profile-store";

const SCRIPTED_TRANSCRIPT =
  "السلام عليكم، معكم أخوكم أبو أحمد، عمري 32 سنة من سكان مدينة جدة، أشتغل في صيانة شبكات وأنظمة السباكة المنزلية والتجارية من أكثر من 10 سنوات، وأفهم في كشف التسريبات، وصيانة التمديدات الهيدروليكية، وحالات الطوارئ، وأبحث عن عقد دوام كامل داخل منطقة مكة المكرمة.";

export const Route = createFileRoute("/interview")({
  head: () => ({
    meta: [
      { title: "Voice Profile — Yusr" },
      { name: "description", content: "Record your skills with your voice. Yusr listens, transcribes, and builds your professional profile." },
    ],
  }),
  component: InterviewPage,
});

function InterviewPage() {
  const { t, lang } = useI18n();
  const isAr = lang === "ar";
  const navigate = useNavigate();
  const [recording, setRecording] = useState(false);
  const [paused, setPaused] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interim, setInterim] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [supported] = useState(true);
  const [files, setFiles] = useState<File[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const wordIndexRef = useRef(0);
  const wordsRef = useRef<string[]>(SCRIPTED_TRANSCRIPT.split(/\s+/));

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const releaseMic = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTimer();
      releaseMic();
    };
  }, []);

  const streamScriptedText = () => {
    clearTimer();
    timerRef.current = window.setInterval(() => {
      const idx = wordIndexRef.current;
      if (idx >= wordsRef.current.length) {
        clearTimer();
        return;
      }
      const nextWords = wordsRef.current.slice(0, idx + 1).join(" ");
      setTranscript(nextWords);
      wordIndexRef.current = idx + 1;
    }, 180);
  };

  const startRec = async () => {
    wordIndexRef.current = 0;
    setTranscript("");
    setInterim("");
    setRecording(true);
    setPaused(false);
    try {
      if (navigator.mediaDevices?.getUserMedia) {
        streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      }
    } catch {
      /* permission denied — still run demo */
    }
    streamScriptedText();
  };

  const pauseRec = () => {
    clearTimer();
    setPaused(true);
  };
  const resumeRec = () => {
    setPaused(false);
    streamScriptedText();
  };
  const stopRec = () => {
    clearTimer();
    releaseMic();
    setRecording(false);
    setPaused(false);
  };

  const handleSubmit = () => {
    setAnalyzing(true);
    clearTimer();
    releaseMic();
    // Always finalize the full scripted transcript, regardless of streaming progress.
    setTranscript(SCRIPTED_TRANSCRIPT);
    const profile = buildProfileFromTranscript(SCRIPTED_TRANSCRIPT, files.map((f) => f.name));
    saveProfile(profile);
    setTimeout(() => navigate({ to: "/profile" }), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary">
            {t("brand")} · {t("interview_title")}
          </span>
          <h1 className={`mt-2 text-3xl font-black sm:text-4xl ${isAr ? "font-[family-name:var(--font-display)]" : ""}`}>
            {t("interview_title")}
          </h1>
        </div>

        {/* Tutorial video */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-elegant">
          <div className="relative aspect-video w-full gradient-emerald">
            <div className="pointer-events-none absolute inset-0 rounded-t-3xl ring-1 ring-inset ring-gold/30" />
            <iframe
              src="https://drive.google.com/file/d/1BM28BsVOZ32rXWQHZNOquBXGM1WCrEyZ/preview"
              title="Yusr Voice Profile Tutorial"
              loading="lazy"
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          <div className="p-5 sm:p-6">
            <h2 className="text-base font-bold sm:text-lg">{t("tutorial_title")}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t("tutorial_desc")}</p>
          </div>
        </div>

        {/* Microphone */}
        <div className="mt-10 rounded-3xl border border-primary/20 bg-gradient-to-b from-secondary/40 to-background p-8 text-center sm:p-14">
          <div className="relative mx-auto grid h-40 w-40 place-items-center">
            {recording && !paused && (
              <>
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/30" />
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-gold/20 [animation-delay:0.6s]" />
              </>
            )}
            <button
              onClick={() => (recording ? stopRec() : startRec())}
              disabled={!supported}
              className={`relative grid h-32 w-32 place-items-center rounded-full transition ${
                recording && !paused
                  ? "gradient-gold shadow-glow-gold scale-105"
                  : "gradient-emerald shadow-glow-green hover:scale-105"
              } ${!supported ? "opacity-60" : ""}`}
              aria-label="Toggle recording"
            >
              <Mic className={`h-14 w-14 ${recording && !paused ? "text-gold-foreground" : "text-white"}`} />
            </button>
          </div>

          {recording && !paused && (
            <div className="mt-6 flex items-end justify-center gap-1 h-10">
              {Array.from({ length: 20 }).map((_, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-full bg-primary animate-soundwave"
                  style={{ height: `${20 + ((i * 13) % 30)}px`, animationDelay: `${i * 0.05}s` }}
                />
              ))}
            </div>
          )}

          <p className="mt-6 text-sm font-semibold text-primary">
            {recording && !paused ? t("mic_recording") : t("mic_tap")}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            {t("mic_prompt")}
          </p>

          {recording && (
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {paused ? (
                <button onClick={resumeRec} className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/20">
                  <Play className="h-4 w-4" /> {t("mic_resume")}
                </button>
              ) : (
                <button onClick={pauseRec} className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold hover:bg-gold/20">
                  <Pause className="h-4 w-4" /> {t("mic_pause")}
                </button>
              )}
              <button onClick={stopRec} className="inline-flex items-center gap-2 rounded-full border border-destructive/40 bg-destructive/10 px-4 py-2 text-sm font-semibold text-destructive hover:bg-destructive/20">
                <Square className="h-4 w-4" /> {t("mic_stop")}
              </button>
            </div>
          )}

          {/* Live Transcript */}
          <div className="mt-8 text-start">
            <div className="min-h-32 rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed text-foreground/90 shadow-inner">
              {transcript || interim ? (
                <>
                  <span>{transcript}</span>
                  {interim && <span className="text-muted-foreground"> {interim}</span>}
                </>
              ) : (
                <span className="text-muted-foreground">{t("transcript_placeholder")}</span>
              )}
            </div>
            {!supported && (
              <p className="mt-2 text-xs text-destructive">
                {isAr ? "المتصفح لا يدعم التعرف الصوتي — جرّب متصفح Chrome." : "Your browser doesn't support live speech recognition — try Chrome."}
              </p>
            )}
          </div>
        </div>

        {/* Upload */}
        <div className="mt-10 rounded-3xl border-2 border-dashed border-gold/40 bg-gold/5 p-8 text-center transition hover:border-gold hover:bg-gold/10">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gold/20 text-gold">
            <UploadCloud className="h-8 w-8" />
          </div>
          <h3 className="mt-4 text-base font-bold sm:text-lg">{t("upload_title")}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{t("upload_desc")}</p>
          <button
            onClick={() => inputRef.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-full gradient-gold px-5 py-2.5 text-sm font-bold text-gold-foreground shadow-glow-gold transition hover:scale-105"
          >
            <UploadCloud className="h-4 w-4" />
            {t("upload_title")}
          </button>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
          />
          {files.length > 0 && (
            <ul className="mt-5 flex flex-wrap justify-center gap-2 text-xs">
              {files.map((f, i) => (
                <li key={i} className="inline-flex items-center gap-1 rounded-full bg-card px-3 py-1 shadow-sm">
                  {f.name}
                  <button onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}>
                    <X className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={analyzing}
          className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl gradient-emerald px-6 py-5 text-base font-bold text-primary-foreground shadow-glow-green transition hover:scale-[1.01] disabled:opacity-80 sm:text-lg"
        >
          {analyzing ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              {t("analyzing")}
            </>
          ) : (
            <>
              {t("submit")}
              <ArrowRight className="h-5 w-5 rtl:rotate-180" />
            </>
          )}
        </button>
      </main>
    </div>
  );
}