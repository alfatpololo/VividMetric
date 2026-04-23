"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { PricingStyleGlowFrame } from "@/components/ui/PricingStyleGlowFrame";
import { cn } from "@/lib/cn";

const infoLabelClass = "text-sm font-semibold uppercase tracking-[0.22em] text-vm-secondary";
const infoTitleClass = "mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl";
const infoBodyClass = "mt-5 max-w-lg text-base leading-relaxed text-white/65 md:text-lg";
const infoButtonClass =
  "mt-8 inline-flex h-12 items-center justify-center rounded-full border border-white/20 px-7 text-base font-semibold text-white transition-colors hover:bg-white/10";

const modeCardCtaClass =
  "mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-vm-primary text-base font-semibold text-white shadow-[0_12px_28px_-14px_rgba(123,92,255,0.55)] transition-[opacity,filter] hover:brightness-110 active:brightness-95";

/** Layout shell for mock cards in the grid (glow lives on PricingStyleGlowFrame only) */
const cardShellRight = "w-full max-w-[520px] justify-self-end";
const cardShellLeft = "w-full max-w-[520px] justify-self-start";
const cardFrameClass = "flex min-h-[520px] w-full flex-col bg-[#0d1324] p-6 md:p-7";

const TEXT_PROMPT_FULL =
  "A futuristic city at sunset with flying cars, cinematic depth, and smooth camera motion.";
const MODE_TEXT_VIDEO_SRC = "/gallery/clip-01.mp4";
const MODE_IMAGE_VIDEO_SRC = "/gallery/clip-04.mp4";
const MODE_VIDEO_VIDEO_SRC = "/gallery/clip-07.mp4";

type TextControlKey = "mode" | "size" | "length" | "color";
type ImageStage = "upload" | "prompt" | "generating" | "done";
type VideoStage = "upload" | "prompt" | "generating" | "done";

function hash01(n: number, salt: number) {
  const x = Math.sin(n * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Deterministic star layout for Modes section sky (SSR-safe). */
const MODES_STARS = Array.from({ length: 320 }, (_, i) => {
  const u1 = hash01(i, 1);
  const u2 = hash01(i, 2);
  const u3 = hash01(i, 3);
  const u4 = hash01(i, 4);
  const size = u3 < 0.68 ? 1 : u3 < 0.9 ? 2 : 1.5;
  const tone = u4 < 0.82 ? "white" : u4 < 0.93 ? "cyan" : "violet";
  return {
    leftPct: u1 * 92 + 4,
    topPct: u2 * 86 + 7,
    size,
    duration: 2.1 + u1 * 3.6,
    delay: u2 * 6.5,
    variant: i % 2 === 0 ? "a" : "b",
    tone,
  } as const;
});

function ToolbarChip({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
        active
          ? "border-vm-primary/60 bg-vm-primary/20 text-white"
          : "border-white/10 bg-[#131a30]/80 text-white/78",
      )}
    >
      {label}
    </span>
  );
}

export function UseCasesSection() {
  const [typedPrompt, setTypedPrompt] = useState("");
  const [activeControl, setActiveControl] = useState<TextControlKey | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showTextPreview, setShowTextPreview] = useState(false);
  const [imageStage, setImageStage] = useState<ImageStage>("upload");
  const [imagePrompt, setImagePrompt] = useState("");
  const [imageUploadedName, setImageUploadedName] = useState("city-reference.png");
  const [videoStage, setVideoStage] = useState<VideoStage>("upload");
  const [videoPrompt, setVideoPrompt] = useState("");
  const [videoUploadedName, setVideoUploadedName] = useState("street-shot.mp4");

  useEffect(() => {
    let alive = true;
    const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

    const run = async () => {
      while (alive) {
        setTypedPrompt("");
        setActiveControl(null);
        setIsGenerating(false);
        setShowTextPreview(false);

        for (let i = 1; i <= TEXT_PROMPT_FULL.length && alive; i++) {
          setTypedPrompt(TEXT_PROMPT_FULL.slice(0, i));
          await sleep(20);
        }
        if (!alive) break;

        await sleep(380);
        const controls: TextControlKey[] = ["mode", "size", "length", "color"];
        for (const key of controls) {
          if (!alive) break;
          setActiveControl(key);
          await sleep(280);
        }
        if (!alive) break;

        setActiveControl(null);
        await sleep(200);
        setIsGenerating(true);
        await sleep(1500);
        setIsGenerating(false);
        setShowTextPreview(true);
        await sleep(2100);
      }
    };

    void run();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
    const prompt =
      "Transform this clip with cinematic color grade, smoother stabilization, and premium contrast while preserving motion timing.";

    const run = async () => {
      while (alive) {
        setVideoStage("upload");
        setVideoPrompt("");
        setVideoUploadedName("street-shot.mp4");
        await sleep(1300);
        if (!alive) break;

        setVideoStage("prompt");
        for (let i = 1; i <= prompt.length && alive; i++) {
          setVideoPrompt(prompt.slice(0, i));
          await sleep(18);
        }
        if (!alive) break;
        await sleep(550);

        setVideoStage("generating");
        await sleep(1500);
        if (!alive) break;

        setVideoStage("done");
        await sleep(2200);
      }
    };

    void run();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
    const prompt =
      "Animate this uploaded frame with smooth dolly-in, subtle depth parallax, and cinematic neon glow.";

    const run = async () => {
      while (alive) {
        setImageStage("upload");
        setImagePrompt("");
        setImageUploadedName("city-reference.png");
        await sleep(1200);
        if (!alive) break;

        setImageStage("prompt");
        for (let i = 1; i <= prompt.length && alive; i++) {
          setImagePrompt(prompt.slice(0, i));
          await sleep(18);
        }
        if (!alive) break;
        await sleep(600);

        setImageStage("generating");
        await sleep(1500);
        if (!alive) break;

        setImageStage("done");
        await sleep(2200);
      }
    };

    void run();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section
      id="use-cases"
      aria-label="Modes Section"
      className="relative isolate overflow-x-hidden scroll-mt-24 bg-[#0B0F1A] py-12 md:py-16 vm-section-edge-fade"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {/* Ambient rim light (primary + secondary), very low opacity */}
        <div className="absolute left-1/2 top-0 h-[min(52vh,560px)] w-[min(110%,920px)] -translate-x-1/2 -translate-y-[48%] rounded-[100%] bg-vm-primary/[0.09] blur-[72px] md:bg-vm-primary/[0.11] md:blur-[88px]" />
        <div className="absolute right-0 top-[6%] h-[min(42vh,440px)] w-[min(58vw,400px)] max-w-none translate-x-[18%] rounded-[100%] bg-vm-secondary/[0.06] blur-[64px] md:translate-x-[12%] md:blur-[80px]" />
        <div className="absolute bottom-0 left-[8%] h-[min(28vh,300px)] w-[min(85vw,640px)] translate-y-[42%] rounded-[100%] bg-vm-primary/[0.05] blur-[56px]" />
        <div
          className="absolute inset-0 opacity-[0.55] mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse 90% 45% at 50% -8%, rgba(123, 92, 255, 0.07), transparent 52%), radial-gradient(ellipse 55% 40% at 92% 28%, rgba(0, 212, 255, 0.045), transparent 50%)",
          }}
        />
        <div className="absolute inset-0">
          {MODES_STARS.map((s, i) => (
            <span
              key={i}
              className={cn(
                "absolute rounded-full",
                s.variant === "a" ? "vm-modes-star" : "vm-modes-star-b",
                s.tone === "white" && "bg-white/[0.72] shadow-[0_0_2px_rgba(255,255,255,0.18)]",
                s.tone === "cyan" && "bg-vm-secondary/[0.55] shadow-[0_0_3px_rgba(0,212,255,0.22)]",
                s.tone === "violet" && "bg-vm-primary/[0.5] shadow-[0_0_3px_rgba(123,92,255,0.28)]",
              )}
              style={{
                left: `${s.leftPct.toFixed(2)}%`,
                top: `${s.topPct.toFixed(2)}%`,
                width: s.size,
                height: s.size,
                animationDuration: `${s.duration.toFixed(2)}s`,
                animationDelay: `${s.delay.toFixed(2)}s`,
              }}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>
      <Container className="relative z-[1]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center md:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-vm-muted">Modes Section</p>
          </div>

          <div className="space-y-16 md:space-y-24">
            <motion.article
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="grid items-center gap-12 md:grid-cols-2 md:gap-16"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.08 }}
              >
                <p className={infoLabelClass}>Text to Video</p>
                <h3 className={infoTitleClass}>Simple Text Prompts</h3>
                <p className={infoBodyClass}>AI turns text into videos.</p>
                <button type="button" className={infoButtonClass}>
                  Enter Your Prompt
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.2, type: "spring", stiffness: 240, damping: 20 }}
                whileHover={{ scale: 1.03 }}
                className={cardShellRight}
              >
                <PricingStyleGlowFrame edgeStagger={0} roundedClass="rounded-3xl" className={cardFrameClass}>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/45">
                    Enter your text
                  </p>
                <div className="relative mt-4 h-28 rounded-xl border border-white/10 bg-[#121a31]/85 p-4 text-sm leading-relaxed text-white/80">
                  {typedPrompt || " "}
                  {!isGenerating && !showTextPreview && (
                    <span className="ml-1 inline-block h-3 w-px animate-pulse bg-vm-secondary align-middle" />
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <ToolbarChip label="Mode" active={activeControl === "mode"} />
                  <ToolbarChip label="16:9" active={activeControl === "size"} />
                  <ToolbarChip label="5 sec" active={activeControl === "length"} />
                  <ToolbarChip label="Color" active={activeControl === "color"} />
                </div>
                <div className="relative mt-5 h-[210px] overflow-hidden rounded-2xl border border-white/10 bg-[#111a31]/88">
                  {showTextPreview ? (
                    <video
                      src={MODE_TEXT_VIDEO_SRC}
                      className="h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1f2442] via-[#27204f] to-[#102536]">
                      <div className="absolute inset-0 opacity-35" style={{ background: "radial-gradient(circle at 25% 30%, rgba(0,212,255,0.2), transparent 48%)" }} />
                      <div className="absolute inset-0 flex items-center justify-center text-[11px] font-medium text-white/45">
                        {isGenerating ? "Generating preview..." : "Preview will appear here"}
                      </div>
                    </div>
                  )}
                </div>
                  <button
                    type="button"
                    className={cn(modeCardCtaClass, isGenerating && "opacity-90")}
                  >
                    {showTextPreview ? "Generate Again" : isGenerating ? "Generating..." : "Generate"}
                  </button>
                </PricingStyleGlowFrame>
              </motion.div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="grid items-center gap-12 md:grid-cols-2 md:gap-16"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.1, type: "spring", stiffness: 240, damping: 20 }}
                whileHover={{ scale: 1.03 }}
                className={cardShellLeft}
              >
                <PricingStyleGlowFrame edgeStagger={1} roundedClass="rounded-3xl" className={cardFrameClass}>
                  <div className="rounded-xl border border-white/10 bg-[#121a31]/85 px-4 py-3 text-base text-white/80">
                    {imageStage === "upload" ? "Upload your image" : imageUploadedName}
                  </div>

                <div className="mt-4 h-24 rounded-xl border border-white/10 bg-[#121a31]/85 p-4 text-sm leading-relaxed text-white/80">
                  {imageStage === "prompt" || imageStage === "generating" || imageStage === "done" ? imagePrompt : " "}
                  {imageStage === "prompt" && (
                    <span className="ml-1 inline-block h-3 w-px animate-pulse bg-vm-secondary align-middle" />
                  )}
                </div>

                <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#3f2a66] via-[#2b365e] to-[#173750]">
                  {imageStage === "done" ? (
                    <video
                      src={MODE_IMAGE_VIDEO_SRC}
                      className="h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : (
                    <>
                      <div
                        className="absolute inset-0 opacity-35"
                        style={{ background: "radial-gradient(circle at 30% 25%, rgba(236,72,153,0.45), transparent 42%)" }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        {imageStage === "generating" ? (
                          <div className="rounded-full border border-vm-primary/40 bg-black/45 px-3.5 py-1.5 text-sm font-medium text-white/85">
                            Generating video...
                          </div>
                        ) : (
                          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white" aria-hidden>
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        )}
                      </div>
                    </>
                  )}
                </div>

                  <button
                    type="button"
                    className={cn(modeCardCtaClass, imageStage === "generating" && "opacity-90")}
                  >
                    {imageStage === "generating"
                      ? "Generating..."
                      : imageStage === "done"
                        ? "Generate Again"
                        : "Generate"}
                  </button>
                </PricingStyleGlowFrame>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.22 }}
              >
                <p className={infoLabelClass}>Image to Video</p>
                <h3 className={infoTitleClass}>Images to Life</h3>
                <p className={infoBodyClass}>Turn still frames into motion with clean cinematic transitions.</p>
                <button type="button" className={infoButtonClass}>
                  Upload an Image
                </button>
              </motion.div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="grid items-center gap-12 md:grid-cols-2 md:gap-16"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.08 }}
              >
                <p className={infoLabelClass}>Video to Video</p>
                <h3 className={infoTitleClass}>Beyond the Original</h3>
                <p className={infoBodyClass}>Edit or transform existing videos into new creative outputs.</p>
                <button type="button" className={infoButtonClass}>
                  Upload a Video
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.2, type: "spring", stiffness: 240, damping: 20 }}
                whileHover={{ scale: 1.03 }}
                className={cardShellRight}
              >
                <PricingStyleGlowFrame edgeStagger={2} roundedClass="rounded-3xl" className={cardFrameClass}>
                  <div className="rounded-xl border border-white/10 bg-[#121a31]/85 px-4 py-3 text-base text-white/80">
                    {videoStage === "upload" ? "Upload your video" : videoUploadedName}
                  </div>
                <div className="mt-4 h-24 rounded-xl border border-white/10 bg-[#121a31]/85 p-4 text-sm leading-relaxed text-white/80">
                  {videoStage === "prompt" || videoStage === "generating" || videoStage === "done" ? videoPrompt : " "}
                  {videoStage === "prompt" && (
                    <span className="ml-1 inline-block h-3 w-px animate-pulse bg-vm-secondary align-middle" />
                  )}
                </div>
                <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#22304f] to-[#1e1035]">
                  {videoStage === "done" ? (
                    <video
                      src={MODE_VIDEO_VIDEO_SRC}
                      className="h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : (
                    <div className="absolute inset-0">
                      <div className="absolute inset-0 opacity-35" style={{ background: "radial-gradient(circle at 35% 35%, rgba(0,212,255,0.2), transparent 48%)" }} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        {videoStage === "generating" ? (
                          <div className="rounded-full border border-vm-primary/40 bg-black/45 px-3.5 py-1.5 text-sm font-medium text-white/85">
                            Generating video...
                          </div>
                        ) : (
                          <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-white/25 backdrop-blur-sm">
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white" aria-hidden>
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                  <button
                    type="button"
                    className={cn(modeCardCtaClass, videoStage === "generating" && "opacity-90")}
                  >
                    {videoStage === "generating"
                      ? "Generating..."
                      : videoStage === "done"
                        ? "Generate Again"
                        : "Generate"}
                  </button>
                </PricingStyleGlowFrame>
              </motion.div>
            </motion.article>
          </div>
        </div>
      </Container>
    </section>
  );
}
