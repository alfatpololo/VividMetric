"use client";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

const clips = [
  { src: "/gallery/clip-01.mp4", title: "Cinematic Pass", accent: "vm-secondary" },
  { src: "/gallery/clip-02.mp4", title: "Motion Stylize", accent: "vm-primary" },
  { src: "/gallery/clip-03.mp4", title: "Color Lift", accent: "vm-accent" },
  { src: "/gallery/clip-04.mp4", title: "Neon Grade", accent: "white" },
  { src: "/gallery/clip-05.mp4", title: "Depth Remix", accent: "vm-secondary" },
  { src: "/gallery/clip-06.mp4", title: "Commercial Clean", accent: "vm-primary" },
  { src: "/demo-workbench-output.mp4", title: "Studio Output", accent: "vm-accent" },
  { src: "/demo-modes-alt.mp4", title: "Modes Showcase", accent: "vm-secondary" },
] as const;

const topRow = clips.slice(0, 4);
const bottomRow = clips.slice(4, 8);

export function VideoGallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-t border-white/[0.06] py-10 md:py-12 vm-section-edge-fade"
      aria-label="Video gallery"
    >
      <Container>
        <Reveal>
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.24em] text-vm-muted">
            Gallery
          </p>
          <h2 className="mx-auto mt-2 text-center text-2xl font-bold tracking-tight text-white md:text-3xl">
            Frames from the model
          </h2>
        </Reveal>

        <div className="mt-8 space-y-4 overflow-hidden">
          <Reveal>
            <MarqueeRow clips={topRow} direction="right" />
          </Reveal>
          <Reveal delay={0.08}>
            <MarqueeRow clips={bottomRow} direction="left" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function MarqueeRow({
  clips,
  direction,
}: {
  clips: readonly { src: string; title: string; accent: "vm-secondary" | "vm-primary" | "vm-accent" | "white" }[];
  direction: "left" | "right";
}) {
  const repeated = [...clips, ...clips];

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex w-max gap-4"
        animate={direction === "left" ? { x: ["0%", "-50%"] } : { x: ["-50%", "0%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {repeated.map((c, i) => (
          <motion.article
            key={`${c.title}-${i}`}
            className="group relative w-[280px] cursor-default overflow-hidden rounded-xl border border-white/[0.08] bg-black/30 outline-none md:w-[320px]"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            <div className="relative aspect-video bg-black">
              <video
                src={c.src}
                className="h-full w-full object-cover"
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute -left-1/2 top-0 h-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[280%]" />
              </div>
            </div>

            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] font-medium text-white/60">
              <span className="truncate">{c.title}</span>
              <span
                className={cn(
                  "shrink-0 rounded px-1.5 py-0.5 text-[9px] uppercase tracking-wider",
                  c.accent === "vm-secondary" && "bg-vm-secondary/20 text-vm-secondary",
                  c.accent === "vm-primary" && "bg-vm-primary/20 text-vm-primary",
                  c.accent === "vm-accent" && "bg-vm-accent/20 text-vm-accent",
                  c.accent === "white" && "bg-white/10 text-white/80",
                )}
              >
                Play
              </span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
