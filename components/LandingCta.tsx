"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

export function LandingCta() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden border-t border-white/[0.06] py-14 md:py-20 vm-section-edge-fade"
      aria-label="Get started"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(123,92,255,0.18),transparent_48%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(123,92,255,0.14),transparent_55%)]" />
      <Container>
        <div className="relative w-full overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#060a15]/90 px-6 py-12 text-center shadow-[0_20px_80px_-50px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.04)] md:px-12 md:py-16">
          <motion.span
            className="pointer-events-none absolute top-0 h-px w-20 bg-gradient-to-r from-transparent via-vm-primary/80 to-transparent"
            animate={{ left: ["-22%", "100%"] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
          />
          <motion.span
            className="pointer-events-none absolute bottom-0 h-px w-20 bg-gradient-to-r from-transparent via-vm-primary/75 to-transparent"
            animate={{ right: ["-22%", "100%"] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "linear", delay: 0.35 }}
          />
          <motion.span
            className="pointer-events-none absolute left-0 h-16 w-px bg-gradient-to-b from-transparent via-vm-primary/70 to-transparent"
            animate={{ top: ["-26%", "100%"] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "linear", delay: 0.18 }}
          />
          <motion.span
            className="pointer-events-none absolute right-0 h-16 w-px bg-gradient-to-b from-transparent via-vm-primary/70 to-transparent"
            animate={{ bottom: ["-26%", "100%"] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "linear", delay: 0.5 }}
          />

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(123,92,255,0.26),transparent_45%)]" />
          <div className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-vm-primary/40 to-transparent" />
          <div className="relative">
            <div className="mx-auto inline-flex items-center gap-4 rounded-full border border-white/[0.12] bg-black/20 px-4 py-1.5 text-[11px] text-white/60">
              <span>Accessible</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>Reliable</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>Protected</span>
            </div>

            <h2 className="mx-auto mt-7 max-w-2xl text-balance text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
              Make your productivity more efficient. From this time.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/55 md:text-base">
              Get the demo and unleash your productivity. Feel free to get the latest technology and launch faster with confidence.
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-vm-primary px-8 text-sm font-semibold text-white shadow-[0_12px_28px_-14px_rgba(123,92,255,0.9)]"
            >
              Get Started For Free
            </motion.button>
          </div>
        </div>
      </Container>
    </section>
  );
}
