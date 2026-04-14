"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

const styles = [
  { id: "cinematic" as const, label: "Cinematic" },
  { id: "anime" as const, label: "Anime" },
  { id: "commercial" as const, label: "Commercial" },
  { id: "raw" as const, label: "Raw" },
];

type StyleId = (typeof styles)[number]["id"];

const OUTPUT_OPTIONS = [
  { id: "4k", label: "4K · 24 fps · ProRes-ready" },
  { id: "1080", label: "1080p · 30 fps · H.264" },
  { id: "720", label: "720p · 60 fps · Web preview" },
] as const;

/** Distinct gallery clip for studio preview. */
const DEMO_VIDEO_SRC = "/gallery/clip-08.mp4";

const DEMO_PROMPT =
  "A lone astronaut crosses a red desert at golden hour — slow dolly, anamorphic flares, dust in backlight…";

type StudioStep = "typing" | "look" | "output" | "ready" | "generating" | "done";

const CHAR_MS = 28;
const GEN_MS = 3200;
const DONE_HOLD_MS = 7200;

/** Frozen frame from bundled demo — different offsets read as alternate takes. */
const THUMB_TIME_OFFSETS = [0.12, 0.55, 1.05, 1.72] as const;

const SLOT_GRID_STYLE = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
} as const;

function StripPlaceholder({
  loading,
  index,
  progress,
  reduceMotion,
}: {
  loading: boolean;
  index: number;
  progress: number;
  reduceMotion: boolean | null | undefined;
}) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-md bg-[#07090e] ring-1 ring-white/[0.08]">
      <div className="absolute inset-0 opacity-[0.06]" style={SLOT_GRID_STYLE} />
      {loading && !reduceMotion && (
        <>
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-vm-primary/[0.07] to-transparent"
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: index * 0.12,
              ease: "easeInOut",
            }}
          />
          <motion.span
            className="absolute inset-y-0 w-2/5 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
            initial={{ left: "-40%" }}
            animate={{ left: ["-40%", "140%"] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear",
              delay: index * 0.15,
            }}
          />
          <div className="absolute inset-x-2 bottom-2 h-0.5 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-vm-secondary/80 to-vm-primary/80"
              style={{ width: `${progress}%` }}
            />
          </div>
        </>
      )}
      {loading && reduceMotion && (
        <div className="absolute inset-x-2 bottom-2 h-0.5 rounded-full bg-white/[0.08]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-vm-secondary to-vm-primary"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}

function StripThumb({
  src,
  offsetSec,
  active,
}: {
  src: string;
  offsetSec: number;
  active: boolean;
}) {
  const r = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = r.current;
    if (!el) return;
    const apply = () => {
      const d = el.duration;
      if (!Number.isFinite(d) || d <= 0) return;
      el.currentTime = Math.min(offsetSec, Math.max(0, d - 0.06));
      el.pause();
    };
    el.addEventListener("loadedmetadata", apply);
    if (el.readyState >= 1) apply();
    return () => el.removeEventListener("loadedmetadata", apply);
  }, [offsetSec, src]);

  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-md bg-black ring-1 ring-white/[0.08]",
        active && "ring-2 ring-vm-primary/45",
      )}
    >
      <video
        ref={r}
        src={src}
        muted
        playsInline
        preload="metadata"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

export function DemoWorkbench() {
  const reduceMotion = useReducedMotion();
  const [studioStep, setStudioStep] = useState<StudioStep>("typing");
  const [promptText, setPromptText] = useState("");
  const [lookHover, setLookHover] = useState<StyleId | null>(null);
  const [selectedLook, setSelectedLook] = useState<StyleId | null>(null);
  const [outputMenuOpen, setOutputMenuOpen] = useState(false);
  const [outputHighlightIdx, setOutputHighlightIdx] = useState<number | null>(null);
  const [selectedOutputId, setSelectedOutputId] =
    useState<(typeof OUTPUT_OPTIONS)[number]["id"]>("1080");
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const selectedOutputLabel =
    OUTPUT_OPTIONS.find((o) => o.id === selectedOutputId)?.label ?? OUTPUT_OPTIONS[0]!.label;

  useEffect(() => {
    if (studioStep !== "done" || reduceMotion) return;
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    const p = v.play();
    if (p !== undefined) void p.catch(() => {});
  }, [studioStep, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) {
      setPromptText(DEMO_PROMPT);
      setSelectedLook("cinematic");
      setSelectedOutputId("4k");
      setStudioStep("done");
      setOutputMenuOpen(false);
      return;
    }

    let alive = true;
    const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

    const run = async () => {
      while (alive) {
        setStudioStep("typing");
        setPromptText("");
        setSelectedLook(null);
        setLookHover(null);
        setSelectedOutputId("1080");
        setOutputMenuOpen(false);
        setOutputHighlightIdx(null);

        for (let i = 1; i <= DEMO_PROMPT.length && alive; i++) {
          setPromptText(DEMO_PROMPT.slice(0, i));
          await sleep(CHAR_MS);
        }
        if (!alive) break;
        await sleep(420);

        setStudioStep("look");
        for (const s of styles) {
          if (!alive) break;
          setLookHover(s.id);
          await sleep(240);
        }
        if (!alive) break;
        setLookHover(null);
        setSelectedLook("commercial");
        await sleep(520);

        setStudioStep("output");
        setOutputMenuOpen(true);
        for (let i = 0; i < OUTPUT_OPTIONS.length && alive; i++) {
          setOutputHighlightIdx(i);
          await sleep(200);
        }
        if (!alive) break;
        setOutputHighlightIdx(0);
        await sleep(280);
        setSelectedOutputId("4k");
        setOutputMenuOpen(false);
        setOutputHighlightIdx(null);
        await sleep(480);

        setStudioStep("ready");
        await sleep(800);

        setStudioStep("generating");
        setProgress(0);
        const t0 = Date.now();
        while (alive && Date.now() - t0 < GEN_MS) {
          setProgress(Math.min(100, ((Date.now() - t0) / GEN_MS) * 100));
          await sleep(32);
        }
        if (!alive) break;
        setProgress(100);
        setStudioStep("done");
        await sleep(DONE_HOLD_MS);
      }
    };

    void run();
    return () => {
      alive = false;
    };
  }, [reduceMotion]);

  const previewKey =
    studioStep === "generating"
      ? "gen"
      : studioStep === "done"
        ? "done"
        : "wait";

  return (
    <section
      id="demo"
      className="relative scroll-mt-24 pb-10 pt-2 md:pb-14 md:pt-4 lg:pb-16"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[min(80vh,900px)] -translate-y-1/2 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(123, 92, 255, 0.14), transparent 65%)",
        }}
        aria-hidden
      />

      <Container className="relative">
        <header className="mx-auto mb-6 max-w-lg text-center md:mb-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-vm-muted">Studio</p>
        </header>

        <div className="mx-auto w-full max-w-[min(1240px,100%)] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#080c14]/90 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.05)_inset] ring-1 ring-white/[0.04] backdrop-blur-xl md:rounded-3xl">
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-black/30 px-4 py-3 md:px-5">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]/90" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]/90" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]/90" />
            </div>
            <span className="flex-1 text-center text-xs font-medium text-white/35">
              VividMetric Studio
            </span>
            <span className="w-14" aria-hidden />
          </div>

          <div className="grid gap-0 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-0">
            <div className="flex flex-col gap-6 border-b border-white/[0.06] p-5 md:p-6 lg:border-b-0 lg:border-r lg:py-8">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-vm-muted">
                  Prompt
                </label>
                <motion.div
                  layout
                  className="relative mt-2.5 overflow-hidden rounded-xl border border-white/[0.08] bg-black/40 ring-1 ring-white/[0.04]"
                  animate={
                    reduceMotion
                      ? undefined
                      : studioStep === "generating"
                        ? {
                            boxShadow: [
                              "0 0 0 0 rgba(123,92,255,0)",
                              "0 0 28px -4px rgba(123,92,255,0.35)",
                              "0 0 0 0 rgba(123,92,255,0)",
                            ],
                          }
                        : { boxShadow: "0 0 0 0 transparent" }
                  }
                  transition={{ duration: 1.6, repeat: studioStep === "generating" ? Infinity : 0, ease: "easeInOut" }}
                >
                  <textarea
                    readOnly
                    rows={5}
                    value={promptText}
                    className="w-full resize-none bg-transparent p-3.5 text-sm leading-relaxed text-white/90 outline-none ring-0"
                  />
                  {!reduceMotion && studioStep === "typing" && (
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-block h-4 w-px animate-pulse bg-vm-secondary" />
                  )}
                  {!reduceMotion && studioStep === "generating" && (
                    <motion.span
                      className="pointer-events-none absolute bottom-3 right-3 h-2 w-2 rounded-full bg-vm-secondary"
                      animate={{ opacity: [0.35, 1, 0.35] }}
                      transition={{ duration: 0.9, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-vm-muted">Look</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {styles.map((s) => {
                    const isSel = selectedLook === s.id;
                    const isHover = lookHover === s.id && studioStep === "look";
                    return (
                      <span
                        key={s.id}
                        className={cn(
                          "inline-flex rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-200",
                          isSel
                            ? "border-vm-primary/60 bg-vm-primary/20 text-white shadow-[0_0_24px_-8px_rgba(123,92,255,0.6)]"
                            : isHover
                              ? "border-white/25 bg-white/[0.08] text-white/90"
                              : "border-white/[0.08] bg-white/[0.03] text-vm-muted",
                        )}
                      >
                        {s.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="relative">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-vm-muted">Output</p>
                <button
                  type="button"
                  tabIndex={-1}
                  aria-expanded={outputMenuOpen}
                  className={cn(
                    "mt-2 flex w-full items-center justify-between gap-2 rounded-xl border border-white/[0.1] bg-black/35 px-3.5 py-3 text-left text-sm font-medium text-white/90 outline-none",
                    outputMenuOpen && "border-vm-primary/35 ring-1 ring-vm-primary/20",
                    studioStep === "output" && "ring-1 ring-white/10",
                  )}
                >
                  <span className="truncate">{selectedOutputLabel}</span>
                  <motion.span
                    animate={{ rotate: outputMenuOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-vm-muted"
                    aria-hidden
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </motion.span>
                </button>

                <AnimatePresence>
                  {outputMenuOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-white/[0.12] bg-[#0c101c] py-1 shadow-xl ring-1 ring-black/40"
                      role="listbox"
                    >
                      {OUTPUT_OPTIONS.map((opt, i) => (
                        <li
                          key={opt.id}
                          role="option"
                          aria-selected={selectedOutputId === opt.id}
                          className={cn(
                            "px-3.5 py-2.5 text-sm transition-colors",
                            selectedOutputId === opt.id ? "text-white" : "text-white/70",
                            outputHighlightIdx === i && "bg-white/[0.08]",
                          )}
                        >
                          {opt.label}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              <motion.button
                type="button"
                tabIndex={-1}
                disabled={studioStep === "generating"}
                className={cn(
                  "relative mt-auto flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl text-sm font-bold text-white transition-transform",
                  studioStep === "generating" && "pointer-events-none opacity-90",
                )}
                style={{
                  background:
                    "linear-gradient(105deg, #00d4ff 0%, #7b5cff 45%, #ff4d8d 100%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.2), 0 16px 48px -12px rgba(123, 92, 255, 0.5)",
                }}
                animate={
                  reduceMotion
                    ? undefined
                    : studioStep === "ready"
                      ? { scale: [1, 1.03, 1] }
                      : { scale: 1 }
                }
                transition={{ duration: 0.7, repeat: studioStep === "ready" ? Infinity : 0, ease: "easeInOut" }}
              >
                {studioStep === "generating" ? (
                  <>
                    <motion.span
                      className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    Generating…
                  </>
                ) : (
                  <>Generate</>
                )}
              </motion.button>
            </div>

            <div className="relative min-h-[min(56vh,560px)] bg-[#05080f] p-4 md:min-h-[min(62vh,640px)] md:p-5 lg:p-7">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,rgba(123,92,255,0.12),transparent)]" />

              <div className="relative flex h-full min-h-[inherit] flex-col gap-4">
                <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-black shadow-[0_24px_80px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.06]">
                  <div className="flex min-h-0 flex-1 flex-col items-center justify-center p-3 sm:p-4 md:p-5">
                    <div className="relative w-full max-w-3xl overflow-hidden rounded-lg bg-black shadow-inner ring-1 ring-white/[0.08] [aspect-ratio:16/9]">
                      <AnimatePresence mode="wait">
                        {previewKey === "wait" && (
                          <motion.div
                            key="wait"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-[#07090e]"
                          >
                            <div className="absolute inset-0 opacity-[0.06]" style={SLOT_GRID_STYLE} />
                          </motion.div>
                        )}

                        {previewKey === "gen" && (
                          <motion.div
                            key="gen"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex flex-col bg-[#060810]"
                          >
                            <motion.div
                              className="absolute inset-x-0 top-0 z-10 h-0.5 bg-gradient-to-r from-transparent via-vm-secondary to-transparent opacity-90"
                              animate={{ top: ["0%", "100%", "0%"] }}
                              transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            />
                            <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6">
                              <motion.div
                                className="relative h-24 w-24 rounded-full border-2 border-vm-primary/30 sm:h-28 sm:w-28"
                                style={{ borderTopColor: "rgba(0,212,255,0.9)" }}
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 1.2,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                              />
                              <div className="w-full max-w-sm">
                                <div className="mb-2 flex justify-between text-[10px] font-semibold uppercase tracking-wider text-vm-muted">
                                  <span>Synthesizing frames</span>
                                  <span>{Math.round(progress)}%</span>
                                </div>
                                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                                  <motion.div
                                    className="h-full rounded-full bg-gradient-to-r from-vm-secondary to-vm-primary"
                                    style={{ width: `${progress}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-vm-primary/30 bg-black/60 px-3 py-1.5 text-xs font-medium text-vm-secondary backdrop-blur-md sm:bottom-5 sm:left-5">
                              <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vm-secondary opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-vm-secondary" />
                              </span>
                              Generating
                            </div>
                          </motion.div>
                        )}

                        {previewKey === "done" && (
                          <motion.div
                            key="done"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 flex flex-col bg-black"
                          >
                            <video
                              ref={videoRef}
                              className="h-full w-full object-contain"
                              src={DEMO_VIDEO_SRC}
                              muted
                              playsInline
                              loop
                              controls
                              controlsList="nodownload"
                              preload="auto"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div className="grid shrink-0 grid-cols-4 gap-2 md:gap-3">
                  {[0, 1, 2, 3].map((i) =>
                    studioStep === "done" ? (
                      <StripThumb
                        key={`thumb-${i}`}
                        src={DEMO_VIDEO_SRC}
                        offsetSec={THUMB_TIME_OFFSETS[i]!}
                        active={i === 0}
                      />
                    ) : (
                      <StripPlaceholder
                        key={`slot-${i}-${studioStep}`}
                        loading={studioStep === "generating"}
                        index={i}
                        progress={progress}
                        reduceMotion={reduceMotion}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
