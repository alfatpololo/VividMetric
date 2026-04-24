"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

const WORKBENCH_DOTS = {
  backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
} as const;

export function DemoWorkbench() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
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
          "relative overflow-hidden rounded-[26px] border border-white/[0.12] shadow-[0_34px_110px_-52px_rgba(0,0,0,0.9)] md:rounded-[30px]",
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#160a1c] via-[#08050c] to-[#030208]" />
        <div className="absolute inset-0 opacity-[0.35] mix-blend-screen" style={WORKBENCH_DOTS} aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_42%,rgba(123,92,255,0.14),transparent_55%),radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(0,212,255,0.08),transparent_50%)]"
          aria-hidden
        />

        <div className="relative z-[1] border-b border-white/[0.06] px-3 py-2.5 sm:px-4 sm:py-3 md:px-5">
          <div className="mx-auto flex w-full items-center justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">Workbench</span>
            <span className="truncate text-xs font-medium text-white/55">VividMetric Studio</span>
            <span className="shrink-0 text-right text-[11px] text-vm-primary/90">Live</span>
          </div>
        </div>

        <div className="relative z-[1] px-3 pb-3 pt-3 sm:px-4 sm:pb-4 sm:pt-4 md:px-5 md:pb-5 md:pt-5">
          <div className="relative min-h-[440px] overflow-hidden rounded-[18px] bg-[#090612] sm:min-h-[520px] sm:rounded-[20px]">
            <div className="absolute inset-0 opacity-[0.06]" style={WORKBENCH_DOTS} aria-hidden />
            <div className="absolute inset-0 bg-gradient-to-b from-vm-primary/[0.05] via-transparent to-transparent" aria-hidden />
          </div>
        </div>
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
