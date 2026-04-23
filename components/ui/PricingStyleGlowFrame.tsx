"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export type PricingStyleGlowFrameProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "strong";
  /** Stagger edge animation when multiple frames sit in a grid */
  edgeStagger?: number;
  roundedClass?: string;
};

/** Same animated edge lines + glow as pricing tier cards */
export function PricingStyleGlowFrame({
  children,
  className,
  variant = "default",
  edgeStagger = 0,
  roundedClass = "rounded-2xl",
}: PricingStyleGlowFrameProps) {
  const i = edgeStagger;
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#060b18]",
        roundedClass,
        variant === "strong" ? "vm-card-glow-strong" : "vm-card-glow",
        className,
      )}
    >
      <motion.span
        className="pointer-events-none absolute top-0 h-px w-20 bg-gradient-to-r from-transparent via-vm-primary/80 to-transparent"
        animate={{ left: ["-22%", "100%"] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "linear", delay: i * 0.12 }}
      />
      <motion.span
        className="pointer-events-none absolute bottom-0 h-px w-20 bg-gradient-to-r from-transparent via-vm-primary/75 to-transparent"
        animate={{ right: ["-22%", "100%"] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "linear", delay: 0.35 + i * 0.12 }}
      />
      <motion.span
        className="pointer-events-none absolute left-0 h-16 w-px bg-gradient-to-b from-transparent via-vm-primary/70 to-transparent"
        animate={{ top: ["-26%", "100%"] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "linear", delay: 0.18 + i * 0.1 }}
      />
      <motion.span
        className="pointer-events-none absolute right-0 h-16 w-px bg-gradient-to-b from-transparent via-vm-primary/70 to-transparent"
        animate={{ bottom: ["-26%", "100%"] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "linear", delay: 0.5 + i * 0.1 }}
      />
      {children}
    </div>
  );
}
