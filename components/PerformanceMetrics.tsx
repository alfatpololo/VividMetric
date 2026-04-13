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

const metrics = [
  { value: "4.2×", label: "Faster concept-to-cut" },
  { value: "38%", label: "Lift in hook retention" },
  { value: "12+", label: "Locales per brief" },
  { value: "99.9%", label: "Uptime for enterprise" },
];

export function PerformanceMetrics() {
  return (
    <section className="vm-section relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 20% 50%, rgba(123, 92, 255, 0.12), transparent), radial-gradient(ellipse 50% 60% at 80% 50%, rgba(0, 212, 255, 0.08), transparent)",
        }}
      />
      <Container className="relative">
        <Reveal className="mx-auto mb-12 max-w-xl text-center md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Performance you can feel in the edit
          </h2>
          <p className="mt-3 text-vm-muted">
            Benchmarks from design-led teams using VividMetric in production workflows.
          </p>
        </Reveal>

        <motion.div
          className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {metrics.map((m) => (
            <motion.div
              key={m.label}
              variants={fadeUpItem}
              whileHover={{
                scale: 1.04,
                y: -4,
                boxShadow: "0 24px 56px -20px rgba(123, 92, 255, 0.25)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={springHover}
              className="vm-card-surface group relative cursor-default overflow-hidden border border-white/[0.08] p-6 text-center transition-colors duration-300 hover:border-vm-primary/30 md:p-8"
            >
              <div
                className="pointer-events-none absolute inset-0 translate-x-[-130%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
                aria-hidden
              />
              <div className="relative flex flex-col items-center justify-center">
              <span className="vm-text-gradient text-3xl font-bold md:text-4xl">
                {m.value}
              </span>
              <span className="mt-2 text-xs font-medium text-vm-muted md:text-sm">
                {m.label}
              </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
