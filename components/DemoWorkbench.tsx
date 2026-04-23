"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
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

const DEMO_VIDEO_SRC = "/gallery/clip-08.mp4";

const DEMO_PROMPT =
  "A lone astronaut crosses a red desert at golden hour — slow dolly, anamorphic flares, dust in backlight…";

type StudioStep = "typing" | "look" | "output" | "ready" | "generating" | "done";

const CHAR_MS = 28;
const GEN_MS = 3200;
const DONE_HOLD_MS = 7200;

const THUMB_TIME_OFFSETS = [0.12, 0.55, 1.05, 1.72] as const;

const SLOT_GRID_STYLE = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
} as const;

const WORKBENCH_DOTS = {
  backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
} as const;

function glassPanelClass(extra?: string) {
  return cn(
    "rounded-2xl border border-white/[0.12] bg-[#0c0614]/72 shadow-[0_24px_80px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl backdrop-saturate-150",
    extra,
  );
}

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
    <div className="relative aspect-video overflow-hidden rounded-lg border border-white/[0.08] bg-[#101a33]">
      <div className="absolute inset-0 opacity-[0.06]" style={SLOT_GRID_STYLE} />
      {loading && !reduceMotion && (
        <>
          <motion.div
            className="absolute inset-0 bg-vm-primary/[0.06]"
            animate={{ opacity: [0.35, 0.65, 0.35] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: index * 0.12,
              ease: "easeInOut",
            }}
          />
          <motion.span
            className="absolute inset-y-0 w-2/5 bg-white/[0.06]"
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
              className="h-full rounded-full bg-vm-primary/90"
              style={{ width: `${progress}%` }}
            />
          </div>
        </>
      )}
      {loading && reduceMotion && (
        <div className="absolute inset-x-2 bottom-2 h-0.5 rounded-full bg-white/[0.08]">
          <div className="h-full rounded-full bg-vm-primary" style={{ width: `${progress}%` }} />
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
        "relative aspect-video overflow-hidden rounded-lg border border-white/[0.08] bg-[#101a33]",
        active && "border-vm-primary/55 ring-1 ring-vm-primary/25",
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start center"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [62, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [76, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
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
        const currentIdx = OUTPUT_OPTIONS.findIndex((o) => o.id === selectedOutputId);
        const targetIdx = OUTPUT_OPTIONS.findIndex((o) => o.id === "4k");
        const fromIdx = currentIdx >= 0 ? currentIdx : 0;

        if (fromIdx !== targetIdx) {
          const step = fromIdx < targetIdx ? 1 : -1;
          for (let i = fromIdx; alive && i !== targetIdx + step; i += step) {
            setOutputHighlightIdx(i);
            setSelectedOutputId(OUTPUT_OPTIONS[i]!.id);
            await sleep(i === targetIdx ? 320 : 240);
          }
        } else {
          setOutputHighlightIdx(targetIdx);
          await sleep(320);
        }
        if (!alive) break;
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
  const stepLabel =
    studioStep === "typing"
      ? "Typing Prompt"
      : studioStep === "look"
        ? "Selecting Look"
        : studioStep === "output"
          ? "Setting Output"
          : studioStep === "ready"
            ? "Ready to Render"
            : studioStep === "generating"
              ? "Rendering"
              : "Preview Ready";

  const previewActiveTab = studioStep === "done" ? "preview" : "studio";

  const canvasShell = (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[22px] border border-white/[0.14] bg-[#06040c]",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_48px_120px_-32px_rgba(0,0,0,0.88),0_0_100px_-24px_rgba(123,92,255,0.2),0_0_72px_-28px_rgba(0,212,255,0.12)]",
        "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-[2] before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent",
      )}
    >
      <div className="relative aspect-video w-full min-h-0 min-w-0">
        <AnimatePresence mode="wait">
          {previewKey === "wait" && (
            <motion.div
              key="wait"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#0a0812]"
            >
              <div className="absolute inset-0 opacity-[0.07]" style={SLOT_GRID_STYLE} />
              <div className="absolute inset-0 bg-gradient-to-b from-vm-primary/[0.06] via-transparent to-transparent" />
            </motion.div>
          )}

          {previewKey === "gen" && (
            <motion.div
              key="gen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col bg-[#08060f]"
            >
              <motion.div
                className="absolute inset-x-0 top-0 z-10 h-px bg-vm-primary/45"
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6">
                <motion.div
                  className="relative h-24 w-24 rounded-full border-2 border-vm-primary/20 border-t-vm-primary sm:h-28 sm:w-28"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <div className="w-full max-w-sm">
                  <div className="mb-2 flex justify-between text-[10px] font-semibold uppercase tracking-wider text-white/50">
                    <span>Synthesizing frames</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-vm-secondary to-vm-primary"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/45 px-3 py-1.5 text-xs font-medium text-white/75 backdrop-blur-md sm:bottom-5 sm:left-5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vm-primary opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-vm-primary" />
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
              className="absolute inset-0 bg-black"
            >
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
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
  );

  const thumbRow = (
    <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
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
  );

  const studioForm = (
    <div className="flex min-h-0 flex-1 flex-col lg:h-full">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto lg:min-h-0">
        <div className="flex items-center gap-1 rounded-xl bg-black/35 p-1">
        <span
          className={cn(
            "flex-1 rounded-lg px-3 py-1.5 text-center text-[11px] font-semibold transition-colors",
            previewActiveTab === "studio"
              ? "bg-vm-primary/20 text-white shadow-[inset_0_0_0_1px_rgba(123,92,255,0.4)]"
              : "text-white/45",
          )}
        >
          Studio
        </span>
        <span
          className={cn(
            "flex-1 rounded-lg px-3 py-1.5 text-center text-[11px] font-semibold transition-colors",
            previewActiveTab === "preview"
              ? "bg-white/[0.08] text-white"
              : "text-white/45",
          )}
        >
          Preview
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Session</p>
          <span className="text-[10px] font-semibold text-vm-primary">{stepLabel}</span>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-vm-secondary to-vm-primary"
            animate={{
              width: `${studioStep === "typing" ? 18 : studioStep === "look" ? 34 : studioStep === "output" ? 50 : studioStep === "ready" ? 66 : studioStep === "generating" ? Math.max(70, progress) : 100}%`,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      <div>
        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Prompt</label>
        <motion.div
          className="relative mt-2 overflow-hidden rounded-xl border border-white/[0.1] bg-black/30"
          animate={
            reduceMotion
              ? undefined
              : studioStep === "generating"
                ? {
                    borderColor: ["rgba(255,255,255,0.1)", "rgba(0,212,255,0.35)", "rgba(255,255,255,0.1)"],
                  }
                : { borderColor: "rgba(255,255,255,0.1)" }
          }
          transition={{ duration: 1.6, repeat: studioStep === "generating" ? Infinity : 0, ease: "easeInOut" }}
        >
          <textarea
            readOnly
            rows={4}
            value={promptText}
            className="max-h-[120px] w-full resize-none bg-transparent p-3 text-[13px] leading-snug text-white/90 outline-none ring-0"
          />
          {!reduceMotion && studioStep === "typing" && (
            <span className="pointer-events-none absolute bottom-3 right-3 inline-block h-4 w-px animate-pulse bg-vm-primary" />
          )}
        </motion.div>
      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Look</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {styles.map((s) => {
            const isSel = selectedLook === s.id;
            const isHover = lookHover === s.id && studioStep === "look";
            return (
              <span
                key={s.id}
                className={cn(
                  "inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors duration-200",
                  isSel
                    ? "border-vm-primary/45 bg-vm-primary/10 text-white"
                    : isHover
                      ? "border-white/25 bg-white/[0.08] text-white/90"
                      : "border-white/[0.08] bg-white/[0.04] text-white/45",
                )}
              >
                {s.label}
              </span>
            );
          })}
        </div>
      </div>

      <div className="relative">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Output</p>
        <button
          type="button"
          tabIndex={-1}
          aria-expanded={outputMenuOpen}
          className={cn(
            "mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl border border-white/[0.1] bg-black/30 px-3 py-2 text-left text-xs font-medium text-white/90 outline-none transition-colors",
            outputMenuOpen && "border-vm-primary/30",
          )}
        >
          <span className="truncate">{selectedOutputLabel}</span>
          <motion.span
            animate={{ rotate: outputMenuOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="shrink-0 text-white/45"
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
              className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-white/[0.12] bg-[#0c0818]/95 py-1 backdrop-blur-xl"
              role="listbox"
            >
              {OUTPUT_OPTIONS.map((opt, i) => (
                <li
                  key={opt.id}
                  role="option"
                  aria-selected={selectedOutputId === opt.id}
                  className={cn(
                    "px-3 py-2 text-xs transition-colors",
                    selectedOutputId === opt.id ? "text-white" : "text-white/65",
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

      <div className="rounded-xl border border-white/[0.08] bg-black/25 p-3">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-white/45">
          <span>Intensity</span>
          <span className="text-vm-primary">{Math.round(studioStep === "generating" ? progress : 72)}%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            className="h-full rounded-full bg-vm-primary/90"
            animate={{
              width: `${studioStep === "generating" ? progress : studioStep === "done" ? 100 : 38}%`,
            }}
            transition={{ duration: 0.35 }}
          />
        </div>
      </div>
      </div>

      <motion.button
        type="button"
        tabIndex={-1}
        disabled={studioStep === "generating"}
        className={cn(
          "relative mt-4 flex h-11 w-full shrink-0 items-center justify-center gap-2 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0a050c] text-xs font-bold uppercase tracking-[0.14em] text-white transition-[transform,filter,box-shadow] hover:border-vm-primary/40 hover:shadow-[0_0_32px_-8px_rgba(123,92,255,0.45)] md:text-[13px] lg:mt-5",
          studioStep === "generating" && "pointer-events-none opacity-90",
        )}
        animate={
          reduceMotion
            ? undefined
            : studioStep === "ready"
              ? { scale: [1, 1.02, 1] }
              : { scale: 1 }
        }
        transition={{ duration: 0.7, repeat: studioStep === "ready" ? Infinity : 0, ease: "easeInOut" }}
      >
        {studioStep === "generating" ? (
          <>
            <motion.span
              className="h-4 w-4 rounded-full border-2 border-white/25 border-t-vm-primary"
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
  );

  const canvasFloatingPanel = (
    <div
      className={glassPanelClass(
        "min-w-0 max-w-[min(260px,calc(100%-4.5rem))] p-3 shadow-[0_12px_40px_rgba(0,0,0,0.55)] sm:max-w-[280px] sm:p-4",
      )}
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Canvas</p>
      <div className="mt-2.5 space-y-2.5">
        <div>
          <div className="flex items-center justify-between text-[11px] text-white/55">
            <span>Content width</span>
            <span className="font-mono text-[10px] text-white/75">1280px</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-white/[0.08]">
            <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-vm-secondary to-vm-primary" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-[11px] text-white/55">
            <span>Width</span>
            <span className="font-mono text-[10px] text-vm-primary">1330</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-white/[0.08]">
            <motion.div
              className="h-full rounded-full bg-vm-primary/90"
              animate={{ width: studioStep === "generating" ? ["62%", "88%", "70%"] : "76%" }}
              transition={{
                duration: 2.2,
                repeat: studioStep === "generating" ? Infinity : 0,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-white/[0.08] bg-black/25 p-2.5 sm:p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/50">GPU</span>
          <span className="font-semibold text-white">
            {studioStep === "done" ? "Idle" : studioStep === "generating" ? `${Math.round(progress)}%` : "Warm"}
          </span>
        </div>
        <ul className="mt-2 space-y-1.5 text-[11px] text-white/65">
          <li className="flex justify-between gap-2">
            <span className="truncate">Tokenized</span>
            <span className="shrink-0 text-white/35">now</span>
          </li>
          <li className="flex justify-between gap-2">
            <span className="truncate">Style graph</span>
            <span className="shrink-0 text-white/35">+2s</span>
          </li>
        </ul>
      </div>
    </div>
  );

  const previewDockIcons = [
    <path key="p" d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />,
    <g key="m">
      <path d="M12 3a6 6 0 006 6 6 6 0 00-6 6 6 6 0 01-6-6 6 6 0 006-6z" />
    </g>,
    <g key="g">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </g>,
  ] as const;

  const previewDock = (
    <div
      className={glassPanelClass(
        "pointer-events-auto flex flex-col items-stretch gap-0.5 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] sm:gap-1 sm:p-2",
      )}
      role="toolbar"
      aria-label="Preview tools"
    >
      {previewDockIcons.map((d, i) => (
        <button
          key={i}
          type="button"
          tabIndex={-1}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-white/55 transition-colors hover:bg-white/[0.08] hover:text-white sm:h-10 sm:w-10 sm:rounded-xl"
          aria-hidden
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            {d}
          </svg>
        </button>
      ))}
    </div>
  );

  const body = (
    <Container className="relative">
      <div className="relative overflow-hidden rounded-[28px] border border-white/[0.12] shadow-[0_40px_120px_-48px_rgba(0,0,0,0.9)] md:rounded-[32px]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#160a1c] via-[#08050c] to-[#030208]" />
        <div
          className="absolute inset-0 opacity-[0.4] mix-blend-screen"
          style={WORKBENCH_DOTS}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_42%,rgba(123,92,255,0.14),transparent_55%),radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(0,212,255,0.08),transparent_50%)]"
          aria-hidden
        />

        <div className="relative z-[1] border-b border-white/[0.06] px-3 py-2.5 sm:px-4 sm:py-3 md:px-5">
          <div className="mx-auto flex w-full items-center justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Workbench
            </span>
            <span className="truncate text-xs font-medium text-white/55">VividMetric Studio</span>
            <span className="shrink-0 text-right text-[11px] text-vm-primary/90">Live</span>
          </div>
        </div>

        <div className="relative z-[1] px-3 pb-3 pt-3 sm:px-4 sm:pb-4 sm:pt-4 lg:px-5 lg:pb-4 lg:pt-5">
          <div className="mx-auto grid w-full grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[minmax(220px,24%)_minmax(0,1fr)] xl:grid-cols-[minmax(250px,24%)_minmax(0,1fr)] 2xl:grid-cols-[minmax(270px,23%)_minmax(0,1fr)] lg:items-stretch lg:gap-5 xl:gap-6">
            <aside className="order-2 flex min-h-0 min-w-0 flex-col lg:order-1 lg:h-full">
              <div
                className={cn(
                  glassPanelClass("p-4 sm:p-5"),
                  "flex min-h-0 min-w-0 flex-col lg:h-full lg:flex-1",
                )}
              >
                {studioForm}
              </div>
            </aside>

            <div className="order-1 flex min-h-0 min-w-0 flex-col space-y-3 lg:order-2 lg:h-full">
              <div className="relative">
                {canvasShell}
                <div className="pointer-events-none absolute inset-0 rounded-[22px]">
                  <div className="pointer-events-auto absolute left-2 top-2 z-[6] sm:left-3 sm:top-3 md:left-4 md:top-4">
                    {canvasFloatingPanel}
                  </div>
                  <div className="pointer-events-auto absolute right-2 top-1/2 z-[5] -translate-y-1/2 sm:right-3 md:right-4">
                    {previewDock}
                  </div>
                </div>
              </div>
              {thumbRow}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );

  return (
    <section
      ref={sectionRef}
      id="demo"
      aria-label="VividMetric Studio demo"
      className="relative z-[1] overflow-x-hidden scroll-mt-24 bg-transparent pb-2 pt-0 md:pb-3 md:pt-1 lg:pb-4"
    >
      {reduceMotion ? (
        <div className="relative z-10 w-full">{body}</div>
      ) : (
        <div className="relative z-10 w-full [perspective:min(1400px,100vw)]">
          <motion.div
            className="will-change-transform"
            style={{
              rotateX,
              y,
              scale,
              transformOrigin: "50% 92%",
              transformStyle: "preserve-3d",
            }}
          >
            {body}
          </motion.div>
        </div>
      )}
    </section>
  );
}
