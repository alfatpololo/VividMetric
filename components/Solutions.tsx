"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import {
  staggerContainer,
  fadeUpItem,
  viewportOnce,
  springHover,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

const blocks = [
  {
    id: "agencies",
    label: "Agencies",
    headline: "Pitch-ready storyboards in hours",
    copy: "Win rooms faster with motion comps, variant explorations, and client-safe previews—before you touch an editor.",
    points: ["Shared moodboards", "Revision trails", "White-label exports"],
    accent: "from-vm-primary/20 to-transparent",
  },
  {
    id: "brands",
    label: "Brands",
    headline: "Campaign velocity without creative debt",
    copy: "Launch always-on social, retail screens, and lifecycle video from one brief. Stay on-brand at every resolution.",
    points: ["Governed libraries", "Regional variants", "Performance insights"],
    accent: "from-vm-secondary/15 to-transparent",
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="vm-section">
      <Container>
        <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            Agencies & brands, one pipeline
          </h2>
          <p className="mt-4 text-lg text-vm-muted">
            Same cinematic engine—tuned for how your team actually ships work.
          </p>
        </Reveal>

        <motion.div
          className="grid gap-6 lg:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {blocks.map((b) => (
            <motion.div
              key={b.id}
              variants={fadeUpItem}
              whileHover={{
                y: -6,
                boxShadow: "0 32px 80px -28px rgba(123, 92, 255, 0.22)",
              }}
              whileTap={{ scale: 0.99 }}
              transition={springHover}
              className={cn(
                "group relative cursor-default overflow-hidden rounded-3xl border border-white/[0.08] bg-vm-card/60 p-8 transition-colors duration-300 md:p-10",
                "shadow-[0_24px_80px_-32px_rgba(0,0,0,0.6)]",
                "hover:border-vm-primary/25",
              )}
            >
              <div
                className="pointer-events-none absolute inset-0 translate-x-[-120%] skew-x-[-16deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]"
                aria-hidden
              />
              <div
                className={cn(
                  "pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br blur-3xl transition-transform duration-500 group-hover:scale-110",
                  b.accent,
                )}
              />
              <motion.span
                className="relative inline-block rounded-full border border-white/10 bg-vm-surface px-3 py-1 text-xs font-semibold text-vm-secondary"
                whileHover={{ scale: 1.04 }}
                transition={springHover}
              >
                {b.label}
              </motion.span>
              <h3 className="relative mt-6 text-2xl font-bold text-white md:text-3xl">
                {b.headline}
              </h3>
              <p className="relative mt-3 max-w-md text-sm leading-relaxed text-vm-muted md:text-base">
                {b.copy}
              </p>
              <ul className="relative mt-8 flex flex-wrap gap-3">
                {b.points.map((p) => (
                  <motion.li
                    key={p}
                    className="cursor-default rounded-lg border border-white/[0.06] bg-vm-bg/40 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors duration-200 hover:border-vm-primary/30 hover:text-white"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={springHover}
                  >
                    {p}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
