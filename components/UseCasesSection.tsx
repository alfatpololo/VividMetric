"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

const infoLabelClass = "text-xs font-semibold uppercase tracking-[0.22em] text-vm-secondary";
const infoTitleClass = "mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl";
const infoBodyClass = "mt-4 max-w-md text-sm leading-relaxed text-white/65 md:text-base";
const infoButtonClass =
  "mt-7 inline-flex h-11 items-center justify-center rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10";

const cardClass =
  "flex min-h-[430px] w-full max-w-[430px] flex-col rounded-3xl border border-white/10 bg-[#1F2937] p-5 md:p-6 shadow-[0_0_0_1px_rgba(123,92,255,0.2),0_18px_64px_-28px_rgba(123,92,255,0.45)]";

const TEXT_PROMPT_FULL =
  "A futuristic city at sunset with flying cars, cinematic depth, and smooth camera motion.";
const MODE_TEXT_VIDEO_SRC = "/gallery/clip-01.mp4";
const MODE_IMAGE_VIDEO_SRC = "/gallery/clip-04.mp4";
const MODE_VIDEO_VIDEO_SRC = "/gallery/clip-07.mp4";

type TextControlKey = "mode" | "size" | "length" | "color";
type ImageStage = "upload" | "prompt" | "generating" | "done";
type VideoStage = "upload" | "prompt" | "generating" | "done";

function ToolbarChip({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
        active
          ? "border-vm-primary/60 bg-vm-primary/20 text-white"
          : "border-white/10 bg-black/30 text-white/70",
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
    <section id="use-cases" aria-label="Modes Section" className="scroll-mt-24 bg-[#0B0F1A] py-14 md:py-20">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center md:mb-14">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-vm-muted">Modes Section</p>
          </div>

          <div className="space-y-14 md:space-y-20">
            <motion.article
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="grid items-center gap-10 md:grid-cols-2 md:gap-14"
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
                className={cardClass}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                  Enter your text
                </p>
                <div className="relative mt-3 h-24 rounded-xl border border-white/10 bg-black/35 p-3 text-xs leading-relaxed text-white/75">
                  {typedPrompt || " "}
                  {!isGenerating && !showTextPreview && (
                    <span className="ml-1 inline-block h-3 w-px animate-pulse bg-vm-secondary align-middle" />
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <ToolbarChip label="Mode" active={activeControl === "mode"} />
                  <ToolbarChip label="16:9" active={activeControl === "size"} />
                  <ToolbarChip label="5 sec" active={activeControl === "length"} />
                  <ToolbarChip label="Color" active={activeControl === "color"} />
                </div>
                <div className="relative mt-4 h-[150px] overflow-hidden rounded-2xl border border-white/10 bg-black/35">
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
                  className={cn(
                    "mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-sm font-semibold text-white transition-opacity",
                    isGenerating && "opacity-90",
                  )}
                >
                  {showTextPreview ? "Generate Again" : isGenerating ? "Generating..." : "Generate"}
                </button>
              </motion.div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="grid items-center gap-10 md:grid-cols-2 md:gap-14"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.1, type: "spring", stiffness: 240, damping: 20 }}
                whileHover={{ scale: 1.03 }}
                className={cardClass}
              >
                <div className="rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-sm text-white/70">
                  {imageStage === "upload" ? "Upload your image" : imageUploadedName}
                </div>

                <div className="mt-3 h-20 rounded-xl border border-white/10 bg-black/35 p-3 text-xs leading-relaxed text-white/75">
                  {imageStage === "prompt" || imageStage === "generating" || imageStage === "done" ? imagePrompt : " "}
                  {imageStage === "prompt" && (
                    <span className="ml-1 inline-block h-3 w-px animate-pulse bg-vm-secondary align-middle" />
                  )}
                </div>

                <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#3f2a66] via-[#2b365e] to-[#173750]">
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
                          <div className="rounded-full border border-vm-primary/40 bg-black/45 px-3 py-1 text-xs font-medium text-white/85">
                            Generating video...
                          </div>
                        ) : (
                          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white" aria-hidden>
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
                  className={cn(
                    "mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-sm font-semibold text-white transition-opacity",
                    imageStage === "generating" && "opacity-90",
                  )}
                >
                  {imageStage === "generating"
                    ? "Generating..."
                    : imageStage === "done"
                      ? "Generate Again"
                      : "Generate"}
                </button>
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
              className="grid items-center gap-10 md:grid-cols-2 md:gap-14"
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
                className={cardClass}
              >
                <div className="rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-sm text-white/70">
                  {videoStage === "upload" ? "Upload your video" : videoUploadedName}
                </div>
                <div className="mt-3 h-20 rounded-xl border border-white/10 bg-black/35 p-3 text-xs leading-relaxed text-white/75">
                  {videoStage === "prompt" || videoStage === "generating" || videoStage === "done" ? videoPrompt : " "}
                  {videoStage === "prompt" && (
                    <span className="ml-1 inline-block h-3 w-px animate-pulse bg-vm-secondary align-middle" />
                  )}
                </div>
                <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#22304f] to-[#1e1035]">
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
                          <div className="rounded-full border border-vm-primary/40 bg-black/45 px-3 py-1 text-xs font-medium text-white/85">
                            Generating video...
                          </div>
                        ) : (
                          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white" aria-hidden>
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
                  className={cn(
                    "mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-sm font-semibold text-white transition-opacity",
                    videoStage === "generating" && "opacity-90",
                  )}
                >
                  {videoStage === "generating"
                    ? "Generating..."
                    : videoStage === "done"
                      ? "Generate Again"
                      : "Generate"}
                </button>
              </motion.div>
            </motion.article>
          </div>
        </div>
      </Container>
    </section>
  );
}
