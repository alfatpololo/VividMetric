"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

const stats = [
  { value: "48K+", label: "Creators on platform" },
  { value: "12.4K", label: "Active studios / month" },
  { value: "2.1M+", label: "Clips generated" },
  { value: "99.97%", label: "Platform uptime" },
] as const;

export function TrustMetrics() {
  return (
    <section
      id="trust"
      aria-label="Platform metrics"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/[0.06] bg-[#0B0F1A] py-16 md:py-20 vm-section-edge-fade"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_16%_0%,rgba(123,92,255,0.16),transparent_62%),radial-gradient(ellipse_58%_40%_at_86%_100%,rgba(0,212,255,0.1),transparent_62%)]"
        aria-hidden
      />
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.4 }}
            className="text-[10px] font-bold uppercase tracking-[0.24em] text-vm-muted"
          >
            Trust
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mt-2 text-balance text-2xl font-bold tracking-tight text-white md:text-3xl md:leading-snug"
          >
            Built for teams that ship video at scale
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/50"
          >
            Real usage across studios, agencies, and in-house creative teams.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-white/[0.09] bg-[#060910]/95 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_0_54px_-26px_rgba(123,92,255,0.32)] md:mt-12 md:p-8 lg:p-10"
        >
          <div
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-vm-primary/55 to-transparent"
            aria-hidden
          />
          <div className="grid grid-cols-2 gap-y-10 gap-x-4 sm:gap-x-6 md:grid-cols-4 md:gap-y-0">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: 0.08 + i * 0.05 }}
                className={cn(
                  "flex flex-col items-center justify-center px-2 text-center md:min-h-[5.5rem] md:px-4",
                  "md:border-l md:border-white/[0.08]",
                  i === 0 && "md:border-l-0",
                )}
              >
                <p className="max-w-[11rem] text-[10px] font-semibold uppercase leading-snug tracking-[0.14em] text-white/45 md:text-[11px] md:tracking-[0.16em]">
                  {s.label}
                </p>
                <p className="mt-2.5 text-[1.75rem] font-bold tabular-nums tracking-tight text-white sm:text-4xl md:mt-3 md:text-[2.35rem] lg:text-5xl">
                  {s.value}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
