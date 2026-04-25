"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

const WORKBENCH_DOTS = {
  backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
} as const;

function IconEdit({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 20h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconRegenerate({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M4.5 9.5V4H9M19.5 14.5V20H15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 15.5a8 8 0 0013.2 2.7M19.5 8.5a8 8 0 00-13.2-2.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconAiSoundtrack({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M9 18V5l12-2v13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M18.5 3.5l.35 1.1 1.15.35-1.15.35L18.5 6.3l-.35-1.1-1.15-.35 1.15-.35.35-1.1z"
        fill="currentColor"
        className="fill-vm-secondary"
      />
    </svg>
  );
}

function IconExport({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 4v10m0 0l3.5-3.5M12 14L8.5 10.5M4 14v5a2 2 0 002 2h12a2 2 0 002-2v-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const WORKBENCH_TOOLS = [
  { id: "edit", label: "Edit", Icon: IconEdit },
  { id: "regenerate", label: "Regenerate", Icon: IconRegenerate },
  { id: "soundtrack", label: "AI soundtrack", Icon: IconAiSoundtrack },
  { id: "export", label: "Export", Icon: IconExport },
] as const;

/** Decorative tool orbs around the “AI video generator” promo (step 5) */
const CINEMA_PROMO_TOOL_ORBS = [
  { id: "orb-edit", Icon: IconEdit, cls: "left-[2%] top-[2%] -rotate-[14deg] sm:left-[0%] sm:top-[0%]" },
  { id: "orb-regen", Icon: IconRegenerate, cls: "right-[0%] top-[6%] rotate-[11deg] sm:right-[-2%] sm:top-[4%]" },
  { id: "orb-sound", Icon: IconAiSoundtrack, cls: "left-[-2%] bottom-[18%] -rotate-[8deg] sm:left-[-4%] sm:bottom-[14%]" },
  { id: "orb-export", Icon: IconExport, cls: "right-[2%] bottom-[16%] rotate-[16deg] sm:right-[-3%] sm:bottom-[12%]" },
  { id: "orb-edit-2", Icon: IconEdit, cls: "left-[18%] top-[38%] -rotate-[22deg] sm:left-[14%] sm:top-[36%]" },
] as const;

/** Durations (ms) per step for the in-panel cinematic loop (step 7 = typing finishes → callback). */
const CINEMA_STEPS_MS = [
  1200, // 0 idle — video visible
  1600, // 1 video fades out
  650, // 2 light shutters close
  160, // 3 hold closed
  240, // 4 snap open
  1800, // 5 promo headline
  1800, // 6 invitation line
  0, // 7 — driven by CinemaPromptTyping onComplete
  1600, // 8 try now
  800, // 9 outro fade
  420, // 10 reset before loop
] as const;

const CINEMA_LAST_INDEX = CINEMA_STEPS_MS.length - 1;

const CINEMA_PROMPT_COMMAND = "/generate";
const CINEMA_PROMPT_BODY =
  "30s hero spot — velvet light, slow dolly-in, product reveal, subtle grain…";

function CinemaPromptTyping({ onComplete }: { onComplete: () => void }) {
  const [typedLen, setTypedLen] = useState(0);
  const body = CINEMA_PROMPT_BODY;

  useEffect(() => {
    if (typedLen >= body.length) {
      const hold = window.setTimeout(onComplete, 950);
      return () => window.clearTimeout(hold);
    }
    const id = window.setTimeout(() => setTypedLen((n) => n + 1), 26);
    return () => window.clearTimeout(id);
  }, [typedLen, body.length, onComplete]);

  const typed = body.slice(0, typedLen);
  const isTyping = typedLen < body.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.99 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-2xl px-1 sm:px-2"
    >
      <p className="mb-3 text-center text-sm font-bold uppercase tracking-[0.24em] text-white/55 sm:mb-4 sm:text-base md:text-lg">
        Prompting
      </p>
      <div className="rounded-2xl border border-white/[0.12] bg-black/60 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_28px_80px_-36px_rgba(123,92,255,0.6)] backdrop-blur-md sm:rounded-3xl sm:px-7 sm:py-5 md:px-8 md:py-6">
        <p className="text-left font-mono text-base leading-relaxed tracking-tight text-white/88 sm:text-lg md:text-xl lg:text-2xl">
          <span className="font-semibold text-vm-secondary">{CINEMA_PROMPT_COMMAND}</span>{" "}
          <span className="text-white">{typed}</span>
          <motion.span
            className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-0.5 bg-vm-primary align-middle sm:w-[3px]"
            animate={isTyping ? { opacity: [1, 0.12, 1] } : { opacity: 1 }}
            transition={
              isTyping ? { duration: 0.72, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }
            }
          />
        </p>
      </div>
    </motion.div>
  );
}

function WorkbenchCinemaLayer({
  step,
  onPromptTypingComplete,
}: {
  step: number;
  onPromptTypingComplete: () => void;
}) {
  const shutterClosed = step >= 2 && step <= 3;
  const shutterY = shutterClosed ? 1 : 0;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[8] overflow-x-hidden overflow-y-visible rounded-[18px] sm:rounded-[20px]"
      aria-hidden
    >
      <div className="absolute inset-0 z-[1] flex flex-col">
        <motion.div
          className="h-1/2 w-full origin-top bg-gradient-to-b from-white/35 via-vm-primary/50 to-transparent"
          initial={false}
          animate={{ scaleY: shutterY }}
          transition={
            shutterClosed
              ? { duration: 0.58, ease: [0.72, 0, 0.28, 1] }
              : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
          }
        />
        <motion.div
          className="h-1/2 w-full origin-bottom bg-gradient-to-t from-white/28 via-vm-secondary/40 to-transparent"
          initial={false}
          animate={{ scaleY: shutterY }}
          transition={
            shutterClosed
              ? { duration: 0.58, ease: [0.72, 0, 0.28, 1] }
              : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
          }
        />
      </div>

      <AnimatePresence>
        {step === 9 ? (
          <motion.div
            key="cinema-outro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 z-[18] bg-black"
          />
        ) : null}
      </AnimatePresence>

      <div className="relative z-[10] flex h-full min-h-[min(360px,52vh)] w-full flex-col items-center justify-center px-5 py-12 sm:px-8">
        <AnimatePresence mode="wait">
          {step === 5 ? (
            <motion.div
              key="cinema-promo-1"
              initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto w-full max-w-3xl px-2 py-12 text-center sm:px-10 sm:py-16 md:px-14 md:py-20"
            >
              {CINEMA_PROMO_TOOL_ORBS.map((orb, i) => (
                <motion.div
                  key={orb.id}
                  className={cn(
                    "absolute z-0 flex h-11 w-11 items-center justify-center rounded-full border-2 border-vm-primary/70 bg-black/30 sm:h-[3.25rem] sm:w-[3.25rem]",
                    "shadow-[0_0_36px_-2px_rgba(123,92,255,0.85),0_0_64px_-12px_rgba(123,92,255,0.45),inset_0_0_28px_rgba(123,92,255,0.12)]",
                    "ring-2 ring-vm-primary/25 backdrop-blur-[3px]",
                    orb.cls,
                  )}
                  initial={{ opacity: 0, scale: 0.55, y: 18, filter: "blur(14px)" }}
                  animate={{ opacity: 0.95, scale: 1, y: 0, filter: "blur(1.2px)" }}
                  transition={{
                    delay: 0.4 + i * 0.11,
                    duration: 0.58,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <orb.Icon className="h-[1.2rem] w-[1.2rem] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.92)] sm:h-[1.35rem] sm:w-[1.35rem]" />
                </motion.div>
              ))}
              <div className="relative z-[1] mx-auto max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.26em] text-vm-primary sm:text-sm md:text-base">
                  AI video generator
                </p>
                <h3 className="mt-4 text-balance text-3xl font-bold leading-[1.08] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.05]">
                  From prompt to polished cut — without the production drag.
                </h3>
              </div>
            </motion.div>
          ) : null}
          {step === 6 ? (
            <motion.div
              key="cinema-promo-2"
              initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl text-center"
            >
              <p className="text-pretty text-xl font-semibold leading-snug text-white sm:text-2xl md:text-3xl md:leading-tight">
                Drop a brief. Iterate in minutes. Ship while the idea still feels fresh.
              </p>
              <p className="mt-5 text-base text-white/50 sm:mt-6 sm:text-lg md:text-xl">
                Built for launches, promos, and always-on social.
              </p>
            </motion.div>
          ) : null}
          {step === 7 ? <CinemaPromptTyping key="cinema-prompt" onComplete={onPromptTypingComplete} /> : null}
          {step === 8 ? (
            <motion.div
              key="cinema-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-w-2xl flex-col items-center gap-6 text-center sm:gap-7"
            >
              <p className="max-w-lg text-balance text-lg font-semibold leading-snug text-white/70 sm:text-xl md:text-2xl">
                Ready when you are — open the studio and try a prompt.
              </p>
              <a
                href="#cta"
                className="pointer-events-auto inline-flex h-12 min-w-[11rem] items-center justify-center rounded-full border border-white/[0.14] bg-gradient-to-b from-white/[0.16] to-white/[0.05] px-10 text-base font-bold text-white shadow-[0_18px_48px_-22px_rgba(123,92,255,0.9)] ring-1 ring-vm-primary/40 transition-[transform,box-shadow,filter] duration-200 hover:scale-[1.04] hover:shadow-[0_22px_56px_-24px_rgba(123,92,255,0.95)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vm-primary/60 active:scale-[0.98] sm:h-14 sm:min-w-[13rem] sm:px-12 sm:text-lg"
              >
                Try now
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {step >= 5 && step <= 8 ? (
        <motion.div
          key="cinema-vignette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_75%_60%_at_50%_45%,transparent_0%,rgba(3,2,10,0.88)_72%,#020108_100%)]"
        />
      ) : null}
    </div>
  );
}

function IconPlay({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M8 5v14l11-7L8 5z" />
    </svg>
  );
}

function IconPause({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
    </svg>
  );
}

export function DemoWorkbench() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const scrubbingRef = useRef(false);
  const videoStageRef = useRef<HTMLDivElement | null>(null);
  const [videoPaused, setVideoPaused] = useState(false);
  const [videoAreaHovered, setVideoAreaHovered] = useState(false);
  const [videoScrubbing, setVideoScrubbing] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);
  const [videoProgress, setVideoProgress] = useState(0);
  const [cinemaStep, setCinemaStep] = useState(0);

  const advanceFromPrompt = useCallback(() => {
    setCinemaStep(8);
  }, []);

  const showVideoChrome = videoAreaHovered || videoPaused || videoScrubbing;

  useEffect(() => {
    if (reduceMotion) return;
    if (cinemaStep === 7) return;
    const ms = CINEMA_STEPS_MS[cinemaStep];
    const id = window.setTimeout(() => {
      setCinemaStep((s) => (s >= CINEMA_LAST_INDEX ? 0 : s + 1));
    }, ms);
    return () => window.clearTimeout(id);
  }, [cinemaStep, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    const v = videoRef.current;
    if (!v) return;
    if (cinemaStep >= 2 && cinemaStep <= 9) {
      v.pause();
    } else {
      void v.play().catch(() => {});
    }
  }, [cinemaStep, reduceMotion]);

  const endScrubAndMaybeClearHover = useCallback(() => {
    scrubbingRef.current = false;
    setVideoScrubbing(false);
    const el = videoRef.current;
    if (el) setVideoProgress(el.currentTime);
    requestAnimationFrame(() => {
      const shell = videoStageRef.current;
      if (shell && !shell.matches(":hover") && !videoRef.current?.paused) {
        setVideoAreaHovered(false);
      }
    });
  }, []);

  const toggleVideoPlayback = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  }, []);

  const syncProgressFromVideo = useCallback(() => {
    const el = videoRef.current;
    if (!el || scrubbingRef.current) return;
    setVideoProgress(el.currentTime);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start center"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [62, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [76, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  const body = (
    <Container className="relative !w-full max-w-5xl">
      <div
        className={cn(
          "relative overflow-hidden rounded-[26px] vm-card-glow shadow-[0_34px_110px_-52px_rgba(0,0,0,0.9)] md:rounded-[30px]",
        )}
      >
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#160a1c] via-[#08050c] to-[#030208]" />
        <div
          className="absolute inset-0 z-0 opacity-[0.35] mix-blend-screen"
          style={WORKBENCH_DOTS}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_42%,rgba(123,92,255,0.14),transparent_55%),radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(0,212,255,0.08),transparent_50%)]"
          aria-hidden
        />

        <div className="relative z-[4] border-b border-white/[0.06] px-3 py-2.5 sm:px-4 sm:py-3 md:px-5">
          <div className="mx-auto flex w-full items-center justify-between gap-3">
            <span className="min-w-0 truncate text-xs font-medium text-white/55">VividMetric</span>
            <span className="shrink-0 text-[11px] text-vm-primary/90">Live</span>
          </div>
        </div>

        <div className="relative z-[4] px-3 pb-3 pt-3 sm:px-4 sm:pb-4 sm:pt-4 md:px-5 md:pb-5 md:pt-5">
          <div className="relative min-h-[480px] overflow-hidden rounded-[18px] bg-[#090612] sm:min-h-[540px] sm:rounded-[20px]">
            <div className="absolute inset-0 opacity-[0.06]" style={WORKBENCH_DOTS} aria-hidden />
            <div className="absolute inset-0 bg-gradient-to-b from-vm-primary/[0.05] via-transparent to-transparent" aria-hidden />

            <div className="relative z-[2] flex min-h-[480px] flex-col items-center justify-center px-4 pb-16 pt-10 sm:min-h-[520px] sm:pb-20 sm:pt-12">
              <div className="relative mx-auto w-full max-w-[min(100%,460px)] sm:max-w-[min(100%,560px)] md:max-w-[min(100%,660px)]">
                {/* Glow follows the full screen unit (video + in-frame toolbar). */}
                <motion.div
                  className="rounded-[22px] border border-white/[0.14] bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-transparent p-[3px] shadow-[0_22px_60px_-34px_rgba(0,0,0,0.95)] sm:rounded-[24px]"
                  animate={{
                    opacity: cinemaStep >= 2 && cinemaStep <= 9 ? 0 : 1,
                    scale: cinemaStep === 1 ? 0.93 : cinemaStep >= 2 && cinemaStep <= 9 ? 0.9 : 1,
                    filter: cinemaStep === 1 ? "blur(10px)" : "blur(0px)",
                  }}
                  transition={
                    cinemaStep === 1
                      ? { duration: 1.45, ease: [0.22, 0.61, 0.36, 1] }
                      : cinemaStep === 0 || cinemaStep >= 10
                        ? { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
                        : { duration: 0.28, ease: [0.4, 0, 0.2, 1] }
                  }
                >
                  <div className="rounded-[19px] bg-[#05030c]/95 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:rounded-[21px]">
                    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-black/60 ring-1 ring-white/[0.04] sm:rounded-[18px]">
                      <div
                        ref={videoStageRef}
                        className="relative aspect-video w-full shrink-0 bg-black"
                        onMouseEnter={() => setVideoAreaHovered(true)}
                        onMouseLeave={() => {
                          if (!scrubbingRef.current) setVideoAreaHovered(false);
                        }}
                      >
                        <div
                          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                          aria-hidden
                        />
                        <video
                          ref={videoRef}
                          className="absolute inset-0 h-full w-full object-cover"
                          autoPlay
                          muted
                          loop
                          playsInline
                          aria-label="Studio output preview"
                          onPlay={() => setVideoPaused(false)}
                          onPause={() => setVideoPaused(true)}
                          onLoadedMetadata={(e) => {
                            const el = e.currentTarget;
                            setVideoDuration(Number.isFinite(el.duration) ? el.duration : 0);
                            setVideoProgress(el.currentTime);
                          }}
                          onTimeUpdate={syncProgressFromVideo}
                        >
                          <source src="/demo-workbench-output.mp4" type="video/mp4" />
                        </video>

                        <div
                          className={cn(
                            "pointer-events-none absolute inset-0 z-[1] bg-black/55 transition-opacity duration-200 ease-out",
                            showVideoChrome ? "opacity-100" : "opacity-0",
                          )}
                          aria-hidden
                        />

                        <div
                          className={cn(
                            "absolute inset-x-0 bottom-0 z-[2] flex items-center gap-2 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-2 pb-2 pt-7 transition-opacity duration-200 ease-out sm:gap-2.5 sm:px-2.5 sm:pb-2.5 sm:pt-8",
                            showVideoChrome ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
                          )}
                          aria-hidden={!showVideoChrome}
                        >
                          <button
                            type="button"
                            onClick={toggleVideoPlayback}
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-black/55 text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.9)] backdrop-blur-sm transition-[background-color,border-color,transform] hover:bg-black/70 hover:border-vm-primary/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vm-primary/60 sm:h-10 sm:w-10",
                              "active:scale-95",
                            )}
                            aria-label={videoPaused ? "Play preview" : "Pause preview"}
                          >
                            {videoPaused ? (
                              <IconPlay className="h-4 w-4 translate-x-px sm:h-[1.125rem] sm:w-[1.125rem]" />
                            ) : (
                              <IconPause className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]" />
                            )}
                          </button>
                          <label className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <span className="sr-only">Video position</span>
                            <input
                              type="range"
                              min={0}
                              max={videoDuration > 0 ? videoDuration : 1}
                              step={0.05}
                              value={videoDuration > 0 ? Math.min(videoProgress, videoDuration) : 0}
                              disabled={videoDuration <= 0}
                              aria-valuemin={0}
                              aria-valuemax={videoDuration > 0 ? videoDuration : 0}
                              aria-valuenow={videoProgress}
                              className={cn(
                                "h-2.5 w-full min-w-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40",
                                "accent-vm-primary",
                                "appearance-none rounded-full bg-white/[0.14]",
                                "[&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-white/[0.12]",
                                "[&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white/90 [&::-webkit-slider-thumb]:bg-vm-primary [&::-webkit-slider-thumb]:shadow-[0_0_14px_rgba(123,92,255,0.75)]",
                                "[&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-white/[0.12]",
                                "[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white/90 [&::-moz-range-thumb]:bg-vm-primary [&::-moz-range-thumb]:shadow-[0_0_14px_rgba(123,92,255,0.75)]",
                              )}
                              onPointerDown={(e) => {
                                scrubbingRef.current = true;
                                setVideoScrubbing(true);
                                e.currentTarget.setPointerCapture(e.pointerId);
                              }}
                              onPointerUp={(e) => {
                                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                                  e.currentTarget.releasePointerCapture(e.pointerId);
                                }
                                endScrubAndMaybeClearHover();
                              }}
                              onPointerCancel={() => {
                                endScrubAndMaybeClearHover();
                              }}
                              onInput={(e) => {
                                const el = videoRef.current;
                                const t = parseFloat(e.currentTarget.value);
                                if (el && Number.isFinite(t)) {
                                  el.currentTime = t;
                                  setVideoProgress(t);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      <div
                        role="toolbar"
                        aria-label="Quick studio actions"
                        className="relative z-[2] border-t border-white/[0.08] bg-gradient-to-b from-[#0c0818]/98 to-[#05030c] px-1.5 py-1.5 sm:px-2 sm:py-2"
                      >
                        <div className="flex flex-wrap items-stretch justify-center gap-1 sm:flex-nowrap sm:gap-1.5">
                          {WORKBENCH_TOOLS.map(({ id, label, Icon }) => (
                            <button
                              key={id}
                              type="button"
                              className={cn(
                                "inline-flex min-w-0 flex-1 basis-[calc(50%-0.125rem)] items-center justify-center gap-1.5 rounded-lg border border-white/[0.09] bg-white/[0.05] px-1.5 py-1.5 text-[10px] font-semibold leading-tight text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:basis-0 sm:gap-2 sm:rounded-xl sm:px-2 sm:py-2 sm:text-[11px]",
                                "transition-[color,background-color,border-color,box-shadow] duration-200",
                                "hover:border-vm-primary/45 hover:bg-vm-primary/[0.14] hover:text-white hover:shadow-[0_0_20px_-8px_rgba(123,92,255,0.55)]",
                                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-vm-primary/60",
                                "active:scale-[0.98]",
                              )}
                            >
                              <Icon className="h-3.5 w-3.5 shrink-0 text-vm-primary sm:h-4 sm:w-4" />
                              <span className="truncate">{label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Primary wash — stronger, punchier pool + specular hint */}
                <div
                  className="pointer-events-none absolute left-1/2 top-full z-0 -mt-6 h-[min(280px,62vw)] w-[min(240%,760px)] -translate-x-1/2 mix-blend-screen sm:-mt-8 sm:h-[min(320px,52vw)] sm:w-[min(220%,840px)] md:w-[min(210%,900px)]"
                  aria-hidden
                  style={{
                    background: [
                      "radial-gradient(ellipse 36% 16% at 50% 0%, rgba(255, 248, 255, 0.45), rgba(200, 185, 255, 0.35) 22%, rgba(123, 92, 255, 0.55) 42%, transparent 58%)",
                      "radial-gradient(ellipse 82% 68% at 50% 20%, rgba(123, 92, 255, 0.55), rgba(123, 92, 255, 0.22) 45%, transparent 70%)",
                      "radial-gradient(ellipse 100% 92% at 50% 44%, rgba(123, 92, 255, 0.28), rgba(0, 212, 255, 0.12) 52%, transparent 78%)",
                    ].join(", "),
                    filter: "blur(38px)",
                  }}
                />
                <div
                  className="pointer-events-none absolute left-1/2 top-full z-0 -mt-5 h-[min(200px,52vw)] w-[min(180%,600px)] -translate-x-1/2 sm:-mt-6 sm:h-[min(240px,44vw)] sm:w-[min(160%,660px)] md:w-[min(150%,720px)]"
                  aria-hidden
                  style={{
                    background: [
                      "radial-gradient(ellipse 55% 42% at 50% 4%, rgba(123, 92, 255, 0.65), rgba(123, 92, 255, 0.22) 52%, transparent 76%)",
                      "radial-gradient(ellipse 90% 70% at 50% 28%, rgba(168, 140, 255, 0.35), transparent 68%)",
                    ].join(", "),
                    filter: "blur(22px)",
                    mixBlendMode: "plus-lighter",
                    opacity: 0.95,
                  }}
                />
              </div>
            </div>
            {!reduceMotion ? (
              <WorkbenchCinemaLayer step={cinemaStep} onPromptTypingComplete={advanceFromPrompt} />
            ) : null}
          </div>
        </div>

        {/* Pricing-style traveling edge light on outer border */}
        {!reduceMotion ? (
          <>
            <motion.span
              className="pointer-events-none absolute top-0 z-[5] h-px w-24 bg-gradient-to-r from-transparent via-vm-primary/80 to-transparent md:w-28"
              aria-hidden
              animate={{ left: ["-22%", "100%"] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.span
              className="pointer-events-none absolute bottom-0 z-[5] h-px w-24 bg-gradient-to-r from-transparent via-vm-primary/75 to-transparent md:w-28"
              aria-hidden
              animate={{ right: ["-22%", "100%"] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "linear", delay: 0.35 }}
            />
            <motion.span
              className="pointer-events-none absolute left-0 z-[5] h-20 w-px bg-gradient-to-b from-transparent via-vm-primary/70 to-transparent md:h-24"
              aria-hidden
              animate={{ top: ["-26%", "100%"] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "linear", delay: 0.18 }}
            />
            <motion.span
              className="pointer-events-none absolute right-0 z-[5] h-20 w-px bg-gradient-to-b from-transparent via-vm-primary/70 to-transparent md:h-24"
              aria-hidden
              animate={{ bottom: ["-26%", "100%"] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "linear", delay: 0.5 }}
            />
          </>
        ) : null}
      </div>
    </Container>
  );

  return (
    <section
      ref={sectionRef}
      id="demo"
      aria-label="VividMetric Studio demo"
      className="relative z-[1] overflow-x-hidden scroll-mt-24 bg-transparent pb-10 pt-0 md:pb-12 md:pt-1 lg:pb-16"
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
