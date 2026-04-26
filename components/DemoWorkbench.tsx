"use client";

import { useEffect, useRef, useState } from "react";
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

function IconSpark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18.5 14.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z" fill="currentColor" />
    </svg>
  );
}

function IconSearch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 16l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconKeyframeGraph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 19h16M4 5v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6.5 15.5l3.5-3 3 1.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="6.5" cy="15.5" r="1.2" fill="currentColor" />
      <circle cx="10" cy="12.5" r="1.2" fill="currentColor" />
      <circle cx="13" cy="14" r="1.2" fill="currentColor" />
      <circle cx="17.5" cy="9" r="1.2" fill="currentColor" />
    </svg>
  );
}

function IconColorWheel({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 4v4M20 12h-4M12 20v-4M4 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

type FeatureDemoId = "effects" | "search" | "keyframe" | "color";
type FeatureMedia = { kind: "video" | "image"; src: string; mimeType?: string };
const FEATURE_DEMOS = [
  {
    id: "effects",
    title: "Massive Effects",
    detail: "Stack dramatic visual treatments in one pass.",
    Icon: IconSpark,
  },
  {
    id: "search",
    title: "Advanced Search",
    detail: "Find clips, assets, and styles semantically.",
    Icon: IconSearch,
  },
  {
    id: "keyframe",
    title: "Keyframe & Graphs",
    detail: "Shape timing curves with frame-level control.",
    Icon: IconKeyframeGraph,
  },
  {
    id: "color",
    title: "Color Wheel & Auto Adjust",
    detail: "Balance tones quickly with automatic correction.",
    Icon: IconColorWheel,
  },
] as const;
const FEATURE_MEDIA: Record<FeatureDemoId, FeatureMedia> = {
  effects: { kind: "video", src: "/effect.image", mimeType: "video/webm" },
  search: { kind: "video", src: "/advance.image", mimeType: "video/webm" },
  keyframe: { kind: "video", src: "/keyframe.image", mimeType: "video/webm" },
  color: { kind: "video", src: "/colors.image", mimeType: "video/webm" },
};

function WorkbenchFeatureLayer({ activeFeature }: { activeFeature: FeatureDemoId }) {
  const videoRefs = useRef<Partial<Record<FeatureDemoId, HTMLVideoElement | null>>>({});

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[8] overflow-hidden rounded-[18px] sm:rounded-[20px]"
      aria-hidden
    >
      <motion.div
        className="absolute inset-0 z-[5] bg-[radial-gradient(ellipse_80%_62%_at_50%_50%,rgba(123,92,255,0.16),rgba(6,4,14,0.88)_70%,#03020a_100%)] backdrop-blur-[1px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <div className="relative z-[10] h-full w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <div className="relative h-full w-full overflow-hidden bg-[#030208]">
              {(Object.keys(FEATURE_MEDIA) as FeatureDemoId[]).map((featureId) => {
                const media = FEATURE_MEDIA[featureId];
                if (media.kind === "image") {
                  return (
                    <img
                      key={featureId}
                      src={media.src}
                      alt=""
                      className={cn(
                        "absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out",
                        activeFeature === featureId ? "opacity-100" : "opacity-0",
                      )}
                    />
                  );
                }

                return (
                  <video
                    key={featureId}
                    ref={(node) => {
                      videoRefs.current[featureId] = node;
                    }}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className={cn(
                      "absolute inset-0 h-full w-full transition-opacity duration-300 ease-out",
                      media.src.endsWith(".image") ? "object-cover" : "object-contain",
                      activeFeature === featureId ? "opacity-100" : "opacity-0",
                    )}
                  >
                    <source src={media.src} type={media.mimeType} />
                  </video>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function DemoWorkbench() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const previewFrameRef = useRef<HTMLDivElement | null>(null);
  const [activeFeature, setActiveFeature] = useState<FeatureDemoId | null>(null);
  const [previewFrameHeight, setPreviewFrameHeight] = useState<number>(0);

  useEffect(() => {
    const node = previewFrameRef.current;
    if (!node) return;

    const updateHeight = () => {
      const next = Math.round(node.getBoundingClientRect().height);
      setPreviewFrameHeight((prev) => (prev === next ? prev : next));
    };

    updateHeight();
    const observer = new ResizeObserver(() => updateHeight());
    observer.observe(node);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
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
          <div
            className="flex flex-col gap-4 lg:flex-row-reverse lg:items-stretch lg:gap-5"
            onMouseLeave={() => setActiveFeature(null)}
          >
            <div className="relative flex min-h-0 min-w-0 flex-1 items-center justify-center">
              <div
                ref={previewFrameRef}
                className="relative min-h-[480px] w-full overflow-hidden rounded-[18px] bg-[#090612] sm:min-h-[540px] sm:rounded-[20px]"
              >
              <div className="absolute inset-0 opacity-[0.06]" style={WORKBENCH_DOTS} aria-hidden />
              <div className="absolute inset-0 bg-gradient-to-b from-vm-primary/[0.05] via-transparent to-transparent" aria-hidden />

              <div className="pointer-events-none absolute inset-0 z-[2]">
                <div className="relative h-full w-full">
                  {activeFeature ? (
                    <motion.div
                      className="absolute inset-0 rounded-[18px] bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-transparent shadow-[0_22px_60px_-34px_rgba(0,0,0,0.95)] sm:rounded-[20px]"
                      animate={{ opacity: 0.35 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ) : null}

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
              {!reduceMotion && activeFeature ? (
                <WorkbenchFeatureLayer activeFeature={activeFeature} />
              ) : null}
              </div>
            </div>

            <div
              className="flex w-full shrink-0 flex-col gap-2.5 lg:h-[var(--preview-frame-height)] lg:w-[220px] lg:max-w-[min(220px,26vw)]"
              style={
                previewFrameHeight > 0
                  ? ({ ["--preview-frame-height"]: `${previewFrameHeight}px` } as Record<string, string>)
                  : undefined
              }
            >
              {FEATURE_DEMOS.map((feature) => (
                <button
                  key={feature.id}
                  type="button"
                  onMouseEnter={() => setActiveFeature(feature.id)}
                  onFocus={() => setActiveFeature(feature.id)}
                  className={cn(
                    "group flex-1 rounded-xl border border-white/[0.1] bg-white/[0.03] px-2.5 py-2.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[border-color,background-color,box-shadow,transform] duration-200 sm:px-3 sm:py-3",
                    "hover:-translate-y-px hover:border-vm-primary/45 hover:bg-vm-primary/[0.12] hover:shadow-[0_0_26px_-14px_rgba(123,92,255,0.9)]",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vm-primary/60",
                    activeFeature === feature.id ? "border-vm-primary/60 bg-vm-primary/[0.14]" : "",
                  )}
                >
                  <div className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.04] text-vm-secondary">
                    <feature.Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-1 text-xs font-semibold leading-tight text-white sm:text-sm">{feature.title}</h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/55 sm:text-xs">{feature.detail}</p>
                </button>
              ))}
            </div>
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
