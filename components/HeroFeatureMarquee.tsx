"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUpItem } from "@/lib/motion";
import { cn } from "@/lib/cn";

const CHIPS = [
  "Easy crafting",
  "No-code workflows",
  "Pro-grade export",
  "Real-time preview",
  "Cinematic looks",
  "Ship faster",
  "Team-ready",
  "Production polish",
] as const;

function CheckGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={cn("h-4 w-4 shrink-0 text-vm-primary sm:h-[1.125rem] sm:w-[1.125rem] md:h-5 md:w-5", className)}
      aria-hidden
    >
      <path
        d="M5.5 10.2 8.4 13l6.1-6.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <span className="vm-glass-chip inline-flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-white/85 sm:gap-3 sm:px-5 sm:py-2.5 sm:text-sm md:px-6 md:text-base">
      <CheckGlyph />
      {label}
    </span>
  );
}

type HeroFeatureMarqueeProps = {
  className?: string;
};

export function HeroFeatureMarquee({ className }: HeroFeatureMarqueeProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div variants={fadeUpItem} className={cn("w-full", className)}>
      <div
        className={cn(
          "relative mx-auto w-full max-w-4xl overflow-hidden py-1.5 sm:py-2",
          "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        )}
      >
        {reduceMotion ? (
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {CHIPS.map((label) => (
              <Chip key={label} label={label} />
            ))}
          </div>
        ) : (
          <div className="vm-hero-marquee-track">
            <div className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
              {CHIPS.map((label) => (
                <Chip key={`m1-${label}`} label={label} />
              ))}
            </div>
            <div className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4" aria-hidden>
              {CHIPS.map((label) => (
                <Chip key={`m2-${label}`} label={label} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
