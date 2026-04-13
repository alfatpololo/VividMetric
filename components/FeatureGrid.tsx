"use client";

import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import {
  staggerContainer,
  fadeUpItem,
  viewportOnce,
  springHover,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

type IconId =
  | "director"
  | "palette"
  | "formats"
  | "team"
  | "audio"
  | "api";

const features: { title: string; desc: string; icon: IconId }[] = [
  {
    title: "Director mode",
    desc: "Shot grammar, camera moves, and pacing you can steer without keyframes.",
    icon: "director",
  },
  {
    title: "Brand-safe palettes",
    desc: "Lock colors, typography overlays, and end cards to your guidelines.",
    icon: "palette",
  },
  {
    title: "Multi-format export",
    desc: "Square, vertical, and widescreen masters from one generation pass.",
    icon: "formats",
  },
  {
    title: "Team workspaces",
    desc: "Share prompts, versions, and approvals in a single creative hub.",
    icon: "team",
  },
  {
    title: "Audio sync",
    desc: "Time cuts to voiceover or music stems with automatic beat alignment.",
    icon: "audio",
  },
  {
    title: "API & batch",
    desc: "Render at scale for catalogs, personalization, and lifecycle campaigns.",
    icon: "api",
  },
];

const cardInteract: Variants = {
  rest: {
    y: 0,
    boxShadow: "0 0 0 0 rgba(123, 92, 255, 0)",
    transition: springHover,
  },
  hover: {
    y: -6,
    boxShadow: "0 28px 64px -28px rgba(123, 92, 255, 0.32)",
    transition: springHover,
  },
};

const iconBubble: Variants = {
  rest: { scale: 1, rotate: 0 },
  hover: {
    scale: 1.08,
    rotate: [0, -4, 4, -2, 0],
    transition: {
      scale: { type: "spring", stiffness: 500, damping: 22 },
      rotate: { duration: 0.55, ease: [0.34, 1.2, 0.64, 1] },
    },
  },
};

const titleInteract: Variants = {
  rest: { x: 0 },
  hover: {
    x: 2,
    transition: { type: "spring", stiffness: 400, damping: 28 },
  },
};

function FeatureIcon({ id, className }: { id: IconId; className?: string }) {
  const c = cn("h-7 w-7 text-vm-primary", className);
  switch (id) {
    case "director":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c} aria-hidden>
          <path
            d="M4 7.5h16a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 18.5H4A1.5 1.5 0 0 1 2.5 17V9A1.5 1.5 0 0 1 4 7.5Z"
            className="fill-vm-primary/15 stroke-vm-primary"
            strokeWidth="1.5"
          />
          <path
            d="M2.5 11h19"
            className="stroke-vm-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            className="fill-vm-primary"
            d="M11.2 12.3 14.8 14.5c.35.2.35.7 0 .9l-3.6 2.2c-.35.22-.8-.03-.8-.45v-4.4c0-.42.45-.67.8-.45Z"
          />
        </svg>
      );
    case "palette":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c} aria-hidden>
          <path
            d="M12 3.5a6.5 6.5 0 1 0 6.4 7.6c-.2 1.1-1.1 1.9-2.2 1.9h-1.2c-.9 0-1.6.7-1.6 1.6v.3c0 .8-.6 1.4-1.4 1.4H9.5A6.5 6.5 0 0 1 12 3.5Z"
            className="fill-vm-primary/15 stroke-vm-primary"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="9.5" r="1.15" className="fill-vm-primary" />
          <circle cx="12" cy="7.5" r="1.15" className="fill-vm-primary opacity-70" />
          <circle cx="15" cy="9.5" r="1.15" className="fill-vm-primary opacity-50" />
        </svg>
      );
    case "formats":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c} aria-hidden>
          <rect
            x="3"
            y="4"
            width="10"
            height="16"
            rx="2"
            className="fill-vm-primary/15 stroke-vm-primary"
            strokeWidth="1.5"
          />
          <rect
            x="14.5"
            y="6"
            width="6.5"
            height="12"
            rx="1.5"
            className="fill-vm-primary/25 stroke-vm-primary"
            strokeWidth="1.5"
          />
          <path
            d="M6.5 8h3M6.5 11h5"
            className="stroke-vm-primary opacity-50"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );
    case "team":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c} aria-hidden>
          <circle
            cx="8"
            cy="9"
            r="2.75"
            className="fill-vm-primary/15 stroke-vm-primary"
            strokeWidth="1.5"
          />
          <path
            d="M4 18.5v-.5c0-1.66 1.34-3 3-3h2c1.66 0 3 1.34 3 3v.5"
            className="stroke-vm-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle
            cx="16.5"
            cy="8.5"
            r="2.25"
            className="fill-vm-primary/25 stroke-vm-primary"
            strokeWidth="1.5"
          />
          <path
            d="M14 18.5v-.3c0-1.1.9-2 2-2h.5"
            className="stroke-vm-primary opacity-70"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "audio":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c} aria-hidden>
          <path
            d="M5 14v-4"
            className="stroke-vm-primary"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M9.5 16V8"
            className="stroke-vm-primary opacity-80"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M14 14v-4"
            className="stroke-vm-primary opacity-60"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M18.5 17V7"
            className="stroke-vm-primary opacity-45"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M3 18.5h18"
            className="stroke-vm-primary/30"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c} aria-hidden>
          <rect
            x="3.5"
            y="5.5"
            width="17"
            height="13"
            rx="2.5"
            className="fill-vm-primary/12 stroke-vm-primary"
            strokeWidth="1.5"
          />
          <path
            d="M8 9.5 5.5 12 8 14.5M16 9.5l2.5 2.5L16 14.5"
            className="stroke-vm-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 15.5h2"
            className="stroke-vm-primary opacity-55"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

export function FeatureGrid() {
  return (
    <section id="features" className="vm-section">
      <Container>
        <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            Built for motion, not noise
          </h2>
          <p className="mt-4 text-lg text-vm-muted">
            Everything you need to brief, generate, and ship polished video—without a
            post house on standby.
          </p>
        </Reveal>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {features.map((f) => (
            <motion.div key={f.title} variants={fadeUpItem} className="h-full">
              <motion.div
                className="group h-full"
                variants={cardInteract}
                initial="rest"
                whileHover="hover"
                animate="rest"
                whileTap={{ scale: 0.985 }}
                transition={springHover}
              >
                <Card
                  hover={false}
                  className={cn(
                    "relative h-full overflow-hidden p-8",
                    "border-white/[0.08] transition-[border-color,background-color] duration-300",
                    "group-hover:border-vm-primary/25 group-hover:bg-vm-card/95",
                  )}
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-vm-primary/15 blur-3xl transition-all duration-500 group-hover:bg-vm-primary/25 group-hover:scale-110"
                    aria-hidden
                  />
                  <div
                    className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-vm-secondary/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden
                  />

                  <div
                    className="pointer-events-none absolute inset-0 translate-x-[-120%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]"
                    aria-hidden
                  />

                  <div className="relative z-[1]">
                    <motion.div
                      variants={iconBubble}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-vm-primary/20 via-vm-primary/10 to-vm-primary/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ring-1 ring-vm-primary/25 transition-[box-shadow,ring-color] duration-300 group-hover:shadow-[0_0_28px_-8px_rgba(123,92,255,0.55)] group-hover:ring-vm-primary/45"
                      aria-hidden
                    >
                      <FeatureIcon id={f.icon} />
                    </motion.div>

                    <motion.h3
                      variants={titleInteract}
                      className="mt-5 text-lg font-bold text-white transition-colors duration-300 group-hover:text-white"
                    >
                      {f.title}
                    </motion.h3>
                    <motion.p
                      variants={{
                        rest: { opacity: 1 },
                        hover: { opacity: 0.92 },
                      }}
                      className="mt-2 text-sm leading-relaxed text-vm-muted transition-colors duration-300 group-hover:text-vm-muted/90"
                    >
                      {f.desc}
                    </motion.p>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
