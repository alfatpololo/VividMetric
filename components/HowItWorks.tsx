"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PricingStyleGlowFrame } from "@/components/ui/PricingStyleGlowFrame";
import { cn } from "@/lib/cn";

const steps = [
  {
    mockup: "input" as const,
    title: "Enter Your Prompt or Image",
    description: "Start by typing a prompt or uploading an image.",
  },
  {
    mockup: "mode" as const,
    title: "Pick a Mode of Choice",
    description: "Choose a style to customize your video.",
  },
  {
    mockup: "output" as const,
    title: "Generate and Download",
    description: "Download your AI-generated video instantly.",
  },
];

/**
 * Isi mockup: grid proporsional — tinggi tengah mengikuti lebar (@container).
 * Pakai gap/padding relatif ke container (cqw) supaya skala rapi di semua breakpoint.
 */
const MOCK_BODY =
  "grid h-full min-h-0 w-full grid-rows-[auto_1fr_auto] gap-[clamp(0.5rem,3cqw,0.85rem)] p-[clamp(0.65rem,3.5cqw,1rem)]";

const loopSoft = { duration: 3.2, repeat: Infinity, ease: "easeInOut" as const };
const loopFast = { duration: 1.2, repeat: Infinity, ease: "easeInOut" as const };

function MockChrome({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "flex h-full min-h-0 w-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0F1A]",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_0_1px_rgba(0,0,0,0.4)]",
      )}
    >
      <div className="flex shrink-0 items-center gap-2 border-b border-white/[0.06] bg-black/35 px-[clamp(0.65rem,3cqw,0.9rem)] py-2">
        <div className="flex gap-1">
          <span className="size-[7px] rounded-full bg-[#ff5f57]/90 sm:size-2" />
          <span className="size-[7px] rounded-full bg-[#febc2e]/85 sm:size-2" />
          <span className="size-[7px] rounded-full bg-[#28c840]/90 sm:size-2" />
        </div>
        <span
          className="flex-1 text-center text-[clamp(9px,2.8cqw,10px)] font-medium tracking-wide text-white/30"
        >
          VividMetric
        </span>
        <span className="w-8 shrink-0 sm:w-10" aria-hidden />
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}

function MockHeaderRow({
  label,
  badge,
  badgeClassName,
}: {
  label: string;
  badge: string;
  badgeClassName?: string;
}) {
  return (
    <div className="flex items-center justify-between text-[clamp(8px,2.4cqw,9px)] font-medium uppercase tracking-[0.14em] text-white/35">
      <span>{label}</span>
      <span
        className={cn(
          "rounded border px-[0.35em] py-[0.2em] normal-case tracking-normal text-[clamp(7px,2.2cqw,8px)] font-semibold",
          badgeClassName ??
            "border-white/[0.08] bg-white/[0.04] text-cyan-300/85",
        )}
      >
        {badge}
      </span>
    </div>
  );
}

function MockFooterRow({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex items-center justify-between border-t border-white/[0.05] pt-[clamp(0.4rem,2cqw,0.65rem)] text-[clamp(8px,2.4cqw,9px)] text-white/25">
      <span className="font-mono tabular-nums">{left}</span>
      <span className="text-right">{right}</span>
    </div>
  );
}

/** Scanlines + vignette biar kerasa footage, bukan blok warna */
function FootageOverlays({ className }: { className?: string }) {
  return (
    <>
      <div
        className={cn(
          "pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay",
          className,
        )}
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.2) 2px, rgba(0,0,0,0.2) 3px)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_60%_at_50%_42%,transparent_25%,rgba(0,0,0,0.55)_100%)]"
        aria-hidden
      />
    </>
  );
}

type DummyScene = "mars" | "hovercar" | "alley" | "drone" | "neon";

function DummyVideoContent({
  scene,
  className,
  compact,
}: {
  scene: DummyScene;
  className?: string;
  /** Thumbnail sangat kecil — isi disederhanakan */
  compact?: boolean;
}) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {scene === "mars" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#b45309]/95 via-[#7c2d12]/90 to-[#1c0a08]" />
          <div className="absolute -right-[5%] top-[8%] aspect-square w-[42%] rounded-full bg-gradient-to-br from-[#fff7ed] via-[#fdba74] to-[#ea580c]/50 opacity-90 blur-[1px]" />
          <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-black via-[#292524]/80 to-transparent" />
          {!compact && (
            <>
              <div className="absolute bottom-[12%] left-[4%] h-[20%] w-[28%] rounded-[50%] bg-black/45 blur-md" />
              <div className="absolute bottom-[14%] right-[12%] h-[14%] w-[22%] rounded-[45%] bg-black/40 blur-md" />
              <svg
                className="absolute bottom-[20%] left-[40%] w-[14%] max-w-[48px] text-white/85"
                viewBox="0 0 24 40"
                fill="currentColor"
                aria-hidden
              >
                <ellipse cx="12" cy="8" rx="7" ry="8" className="text-white/90" />
                <path d="M6 18 L6 38 L10 38 L10 26 L14 26 L14 38 L18 38 L18 18 Q12 14 6 18" />
              </svg>
              <div className="absolute left-[15%] top-[55%] h-px w-[20%] rotate-[-8deg] bg-orange-200/25" />
            </>
          )}
        </>
      )}

      {scene === "hovercar" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0c1929] via-[#1e1b4b] to-[#0f172a]" />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,transparent_40%,rgba(56,189,248,0.15)_50%,transparent_60%)]" />
          {(compact ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((i) => (
            <div
              key={i}
              className="absolute top-[20%] h-[3px] rounded-full bg-cyan-400/35"
              style={{
                left: `${12 + i * 18}%`,
                width: `${22 + i * 4}%`,
                transform: `skewX(-35deg) translateX(${i * 4}px)`,
                opacity: 0.5 - i * 0.06,
              }}
            />
          ))}
          <div className="absolute left-1/2 top-[48%] w-[28%] -translate-x-1/2 -translate-y-1/2">
            <div className="aspect-[2.2/1] skew-x-[-12deg] rounded-sm bg-gradient-to-b from-cyan-400/50 to-indigo-600/40 shadow-[0_0_24px_rgba(34,211,238,0.35)]" />
            {!compact && (
              <div className="absolute -bottom-1 left-1/4 right-1/4 h-1 rounded-full bg-fuchsia-500/60 blur-sm" />
            )}
          </div>
        </>
      )}

      {scene === "alley" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1025] via-[#0f0a14] to-black" />
          <div className="absolute bottom-0 left-0 top-[18%] w-[22%] bg-gradient-to-r from-black/90 to-transparent" />
          <div className="absolute bottom-0 right-0 top-[12%] w-[24%] bg-gradient-to-l from-black/90 to-transparent" />
          <div className="absolute bottom-[8%] left-[28%] h-[55%] w-[6px] bg-gradient-to-t from-amber-500/50 to-amber-200/20 blur-[1px]" />
          <div className="absolute bottom-[8%] right-[32%] h-[48%] w-[5px] bg-gradient-to-t from-orange-600/40 to-transparent blur-[1px]" />
          {!compact && (
            <div className="absolute bottom-[20%] left-1/2 h-[3px] w-[35%] -translate-x-1/2 bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
          )}
        </>
      )}

      {scene === "drone" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-sky-900/90 via-slate-900 to-emerald-950/90" />
          <div className="absolute -left-[10%] top-[30%] h-[40%] w-[70%] rotate-[-6deg] rounded-full bg-emerald-500/10 blur-2xl" />
          <div className="absolute bottom-[25%] left-0 right-0 h-[35%] bg-gradient-to-t from-emerald-900/50 to-transparent" />
          <div className="absolute left-[8%] top-[38%] text-[clamp(6px,2cqw,8px)] font-mono text-white/30">
            REC ●
          </div>
          <div className="absolute bottom-[12%] right-[8%] flex gap-0.5 opacity-40">
            {[1, 2, 3, 4].map((b) => (
              <div key={b} className="h-2 w-1 bg-white/60" />
            ))}
          </div>
        </>
      )}

      {scene === "neon" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0a2e] via-[#2d1b4e] to-[#0f0518]" />
          <div className="absolute bottom-0 left-[10%] right-[10%] top-[25%] bg-[linear-gradient(90deg,transparent_0%,rgba(236,72,153,0.12)_15%,transparent_30%,rgba(34,211,238,0.1)_50%,transparent_70%,rgba(168,85,247,0.12)_85%,transparent_100%)]" />
          {(compact ? [25, 50, 75] : [10, 25, 40, 55, 70, 85]).map((x) => (
            <div
              key={x}
              className="absolute bottom-0 w-px bg-gradient-to-t from-fuchsia-500/40 to-transparent"
              style={{ left: `${x}%`, height: `${35 + (x % 5) * 8}%` }}
            />
          ))}
          {!compact && (
            <div className="absolute left-1/2 top-[40%] h-[20%] w-[18%] -translate-x-1/2 rounded-full border border-cyan-400/30 bg-cyan-400/10 blur-md" />
          )}
        </>
      )}

      {!compact && <FootageOverlays />}
      {compact && (
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_30%,rgba(0,0,0,0.35)_100%)]"
          aria-hidden
        />
      )}
    </div>
  );
}

function IconGenerate({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      style={{ width: "1.05em", height: "1.05em" }}
    >
      <path
        d="M12 4v8m0 0l3-3m-3 3L9 9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 14.5v2A2.5 2.5 0 008.5 19h7a2.5 2.5 0 002.5-2.5v-2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MockupInputCard() {
  const reduce = useReducedMotion();

  return (
    <MockChrome>
      <div className={MOCK_BODY}>
        <MockHeaderRow label="Prompt" badge="Text → Video" />

        <div className="flex min-h-0 flex-1 flex-col justify-between gap-[clamp(0.45rem,2.5cqw,0.65rem)] overflow-hidden">
          <motion.div
            className="flex shrink-0 items-center gap-[clamp(0.35rem,2cqw,0.5rem)] rounded-xl border border-white/[0.08] bg-[#060910] p-[clamp(0.4rem,2.2cqw,0.55rem)] shadow-[inset_0_2px_8px_rgba(0,0,0,0.45)]"
            style={{ fontSize: "clamp(10px, 2.85cqw, 11px)" }}
            animate={
              reduce
                ? undefined
                : {
                    borderColor: [
                      "rgba(255,255,255,0.08)",
                      "rgba(129,140,248,0.35)",
                      "rgba(255,255,255,0.08)",
                    ],
                  }
            }
            transition={{ ...loopSoft, duration: 3.6 }}
          >
            <motion.button
              type="button"
              tabIndex={-1}
              className="flex aspect-square h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-dashed border-white/15 bg-white/[0.03] text-[11px] font-semibold text-white/35 sm:h-9 sm:w-9"
              aria-hidden
              animate={reduce ? undefined : { opacity: [0.45, 0.85, 0.45] }}
              transition={{ ...loopFast, duration: 2 }}
            >
              +
            </motion.button>
            <div className="flex min-h-0 min-w-0 flex-1 items-start gap-0.5">
              <p className="line-clamp-2 flex-1 text-left leading-snug text-white/65">
                Astronaut on Mars at sunset — slow, cinematic shot…
              </p>
              {!reduce && (
                <motion.span
                  className="mt-0.5 inline-block h-[1.1em] w-px shrink-0 rounded-full bg-vm-secondary"
                  animate={{ opacity: [1, 0.15, 1] }}
                  transition={{ duration: 0.85, repeat: Infinity, ease: "linear" }}
                  aria-hidden
                />
              )}
            </div>
            <motion.button
              type="button"
              tabIndex={-1}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white sm:h-10 sm:w-10"
              style={{
                background: "linear-gradient(145deg, #8b5cff 0%, #6366f1 40%, #22d3ee 100%)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.25), 0 10px 28px -10px rgba(99, 102, 241, 0.65)",
              }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              animate={
                reduce
                  ? undefined
                  : {
                      scale: [1, 1.04, 1],
                      boxShadow: [
                        "inset 0 1px 0 rgba(255,255,255,0.25), 0 10px 28px -10px rgba(99, 102, 241, 0.5)",
                        "inset 0 1px 0 rgba(255,255,255,0.3), 0 14px 40px -6px rgba(34, 211, 238, 0.45)",
                        "inset 0 1px 0 rgba(255,255,255,0.25), 0 10px 28px -10px rgba(99, 102, 241, 0.5)",
                      ],
                    }
              }
              transition={{ ...loopSoft, duration: 2.4 }}
              aria-label="Generate"
            >
              <motion.span
                animate={reduce ? undefined : { rotate: [0, 8, -4, 0] }}
                transition={{ ...loopSoft, duration: 4 }}
                className="inline-flex"
              >
                <IconGenerate className="text-white" />
              </motion.span>
            </motion.button>
          </motion.div>

          <motion.div
            className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xl border border-white/[0.1] bg-black"
            animate={reduce ? undefined : { scale: [1, 1.008, 1] }}
            transition={{ ...loopSoft, duration: 5 }}
          >
            <motion.div
              className="absolute inset-0"
              animate={reduce ? undefined : { scale: [1.04, 1.07, 1.04], x: ["-1%", "0.5%", "-1%"] }}
              transition={{ ...loopSoft, duration: 8 }}
            >
              <DummyVideoContent scene="mars" />
            </motion.div>
            <motion.div
              className="pointer-events-none absolute bottom-[clamp(0.35rem,2cqw,0.5rem)] left-[clamp(0.35rem,2cqw,0.5rem)] rounded bg-black/60 px-1.5 py-0.5 font-mono text-[clamp(7px,2.1cqw,8px)] text-white/55 backdrop-blur-sm tabular-nums"
              animate={reduce ? undefined : { opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              00:00:00:00
            </motion.div>
          </motion.div>
        </div>

        <MockFooterRow left="0:00" right="16:9 · 720p" />
      </div>
    </MockChrome>
  );
}

const MODE_PROMPT_FULL = "A futuristic vehicle flying through neon…";

function MockupModeCard() {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(reduce ? MODE_PROMPT_FULL : "");

  useEffect(() => {
    if (reduce) {
      setTyped(MODE_PROMPT_FULL);
      return;
    }

    const full = MODE_PROMPT_FULL;
    let i = 0;
    let wait = 0;
    let typing = true;

    const id = window.setInterval(() => {
      if (wait > 0) {
        wait -= 1;
        return;
      }
      if (typing) {
        if (i < full.length) {
          i += 1;
          setTyped(full.slice(0, i));
        } else {
          typing = false;
          wait = 20;
        }
      } else if (i > 0) {
        i -= 1;
        setTyped(full.slice(0, i));
      } else {
        typing = true;
        wait = 12;
      }
    }, 52);

    return () => window.clearInterval(id);
  }, [reduce]);

  const pills = [
    { label: "Cinematic", active: true },
    { label: "Anime", active: false },
    { label: "3D Render", active: false },
  ] as const;

  return (
    <MockChrome>
      <div className={MOCK_BODY}>
        <MockHeaderRow label="Prompt" badge="Image → Video" />

        <div className="flex min-h-0 flex-1 flex-col justify-center gap-[clamp(0.5rem,3cqw,0.75rem)] overflow-hidden">
          <div className="shrink-0 rounded-xl border border-white/[0.08] bg-[#060910] px-3 py-2.5 text-[clamp(10px,3cqw,12px)] leading-snug shadow-inner">
            <span className="min-h-[2.6em] text-white/70">
              {typed}
              {!reduce && (
                <motion.span
                  className="ml-px inline-block h-[1.05em] w-px translate-y-px rounded-full bg-white/55 align-middle"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  aria-hidden
                />
              )}
            </span>
          </div>

          <div className="shrink-0">
            <p className="mb-[0.35em] text-[clamp(8px,2.4cqw,9px)] font-medium uppercase tracking-[0.14em] text-white/35">
              Style
            </p>
            <div className="flex flex-wrap gap-[0.35em]">
              {pills.map((p) => (
                <motion.span
                  key={p.label}
                  className={cn(
                    "rounded-full border px-[0.65em] py-[0.4em] text-[clamp(9px,2.6cqw,10px)] font-semibold",
                    p.active
                      ? "border-indigo-400/50 bg-gradient-to-b from-indigo-500/35 to-violet-600/15 text-white shadow-[0_0_24px_-8px_rgba(129,140,248,0.55)]"
                      : "border-white/[0.1] bg-white/[0.04] text-white/45",
                  )}
                  animate={
                    reduce || !p.active
                      ? undefined
                      : {
                          scale: [1, 1.035, 1],
                          boxShadow: [
                            "0 0 20px -8px rgba(129,140,248,0.45)",
                            "0 0 30px -4px rgba(129,140,248,0.75)",
                            "0 0 20px -8px rgba(129,140,248,0.45)",
                          ],
                        }
                  }
                  transition={p.active ? { ...loopSoft, duration: 2.2 } : undefined}
                >
                  {p.label}
                </motion.span>
              ))}
            </div>
          </div>

          <motion.div
            className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-black"
            animate={reduce ? undefined : { borderColor: ["rgba(255,255,255,0.08)", "rgba(34,211,238,0.25)", "rgba(255,255,255,0.08)"] }}
            transition={{ ...loopSoft, duration: 3.4 }}
          >
            <motion.div
              className="absolute inset-0"
              animate={reduce ? undefined : { scale: [1.06, 1.12, 1.06], x: ["-2%", "0%", "-2%"] }}
              transition={{ ...loopSoft, duration: 7 }}
            >
              <DummyVideoContent scene="hovercar" />
            </motion.div>
            <motion.div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"
              animate={reduce ? undefined : { opacity: [0.75, 0.95, 0.75] }}
              transition={{ ...loopSoft, duration: 3 }}
            />
            <div className="absolute bottom-[clamp(0.35rem,2cqw,0.5rem)] left-[clamp(0.35rem,2cqw,0.5rem)] rounded-md bg-black/55 px-2 py-0.5 text-[clamp(8px,2.4cqw,9px)] font-medium text-white/75 backdrop-blur-sm">
              Preview · Cinematic
            </div>
          </motion.div>
        </div>

        <MockFooterRow left="0:04" right="16:9 · Cinematic" />
      </div>
    </MockChrome>
  );
}

function MockupOutputCard() {
  const reduce = useReducedMotion();
  const thumbs = [
    { id: "1", flex: "flex-[0.82]", play: false, scene: "alley" as const },
    { id: "2", flex: "flex-[1.36]", play: true, scene: "hovercar" as const },
    { id: "3", flex: "flex-[0.82]", play: false, scene: "neon" as const },
  ] as const;

  return (
    <MockChrome>
      <div className={MOCK_BODY}>
        <motion.div
          animate={reduce ? undefined : { opacity: [0.88, 1, 0.88] }}
          transition={{ ...loopSoft, duration: 3.5 }}
        >
          <MockHeaderRow
            label="Generations"
            badge="Ready"
            badgeClassName="border-emerald-500/25 bg-emerald-500/10 text-emerald-300/90"
          />
        </motion.div>

        <div className="flex min-h-0 flex-1 flex-col justify-between gap-[clamp(0.5rem,3cqw,0.75rem)] overflow-hidden">
          <motion.div
            className="flex aspect-[2.45/1] w-full shrink-0 gap-[2.5%]"
            animate={reduce ? undefined : { x: [-1, 1, -1] }}
            transition={{ ...loopSoft, duration: 5.5 }}
          >
            {thumbs.map((t, i) => (
              <motion.div
                key={t.id}
                className={cn(
                  "relative min-h-0 min-w-0 overflow-hidden rounded-xl border border-white/[0.08] bg-black",
                  t.flex,
                )}
                animate={reduce ? undefined : { y: [0, -2, 0] }}
                transition={{ ...loopSoft, duration: 2.4 + i * 0.35, delay: i * 0.12 }}
              >
                <motion.div
                  className="absolute inset-0"
                  animate={reduce ? undefined : { scale: [1, 1.02, 1] }}
                  transition={{ ...loopSoft, duration: 3 + i * 0.4 }}
                >
                  <DummyVideoContent scene={t.scene} />
                </motion.div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
                {t.play === true && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="flex aspect-square h-[55%] max-h-12 min-h-8 w-auto items-center justify-center rounded-full border border-white/25 bg-black/50 shadow-lg backdrop-blur-md"
                      animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.88, 1, 0.88] }}
                      transition={{ ...loopSoft, duration: 1.8 }}
                    >
                      <span className="ml-0.5 h-0 w-0 border-y-[0.35em] border-l-[0.55em] border-y-transparent border-l-white" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="flex shrink-0 items-center gap-[clamp(0.35rem,2cqw,0.5rem)] rounded-xl border border-white/[0.08] bg-[#060910] px-3 py-2"
            animate={reduce ? undefined : { borderColor: ["rgba(255,255,255,0.08)", "rgba(34,211,238,0.2)", "rgba(255,255,255,0.08)"] }}
            transition={{ ...loopSoft, duration: 2.6 }}
          >
            <motion.div
              className="relative aspect-square h-[2em] max-h-9 min-h-7 w-auto shrink-0 overflow-hidden rounded-lg border border-white/[0.08] bg-black"
              animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
              transition={{ ...loopSoft, duration: 2.2 }}
            >
              <DummyVideoContent scene="mars" compact />
            </motion.div>
            <div className="min-w-0 flex-1">
              <motion.p
                className="truncate text-[clamp(9px,2.6cqw,10px)] font-medium text-white/75"
                animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
                transition={{ ...loopSoft, duration: 2.5 }}
              >
                output_take_04.mp4
              </motion.p>
              <p className="text-[clamp(8px,2.3cqw,9px)] text-white/35">4K · H.264 · 12s</p>
            </div>
            <motion.span
              className="shrink-0 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-[0.45em] py-[0.25em] text-[clamp(8px,2.3cqw,9px)] font-bold text-cyan-300/90"
              animate={reduce ? undefined : { y: [0, -2, 0] }}
              transition={{ ...loopFast, duration: 1.4 }}
            >
              ↓
            </motion.span>
          </motion.div>
        </div>

        <MockFooterRow left="3 variants" right="MP4 · ProRes" />
      </div>
    </MockChrome>
  );
}

function StepMockup({ kind }: { kind: (typeof steps)[number]["mockup"] }) {
  if (kind === "input") return <MockupInputCard />;
  if (kind === "mode") return <MockupModeCard />;
  return <MockupOutputCard />;
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#0B0F1A] py-16 md:py-20 lg:py-24 vm-section-edge-fade"
      aria-label="How it works"
    >
      <Container>
        <Reveal>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.26em] text-white/40">
            How It Works
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.75rem] md:leading-tight">
            Make AI-Generated Video
          </h2>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:mt-16 md:grid-cols-3 md:gap-5 lg:gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <motion.article
                className="h-full"
                whileHover={{
                  scale: 1.015,
                  transition: { type: "spring", stiffness: 400, damping: 30 },
                }}
              >
                <PricingStyleGlowFrame
                  edgeStagger={i}
                  roundedClass="rounded-3xl"
                  className="flex h-full min-h-0 flex-col bg-[#1F2937] p-5 md:p-6 @container"
                >
                  {/* Tinggi mockup ~52% lebar kartu, dibatasi supaya tetap proporsional di layar lebar */}
                  <div className="min-h-[clamp(15.5rem,52cqw,21rem)] flex-1">
                    <StepMockup kind={s.mockup} />
                  </div>
                  <div className="mt-6 border-t border-white/[0.07] pt-6">
                    <h3 className="text-base font-semibold leading-snug text-white md:text-lg">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/45">{s.description}</p>
                  </div>
                </PricingStyleGlowFrame>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
