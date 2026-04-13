"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { ButtonPrimary, ButtonSecondary } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { springLoose } from "@/lib/motion";

export function CTASection() {
  return (
    <section id="cta" className="vm-section pb-24 md:pb-32">
      <Container>
        <Reveal>
          <motion.div
            className="group relative cursor-default overflow-hidden rounded-3xl border border-white/[0.1] bg-gradient-to-br from-vm-primary/25 via-vm-surface to-vm-bg px-8 py-14 text-center md:px-16 md:py-20"
            whileHover={{
              scale: 1.015,
              y: -4,
              boxShadow: "0 36px 90px -32px rgba(123, 92, 255, 0.35)",
            }}
            whileTap={{ scale: 0.992 }}
            transition={springLoose}
          >
            <div
              className="pointer-events-none absolute inset-0 translate-x-[-115%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-[850ms] ease-out group-hover:translate-x-[115%]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-vm-accent/20 blur-[100px]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-vm-secondary/15 blur-[90px]"
              aria-hidden
            />

            <h2 className="relative z-[1] text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              Ready to see your words in motion?
            </h2>
            <p className="relative z-[1] mx-auto mt-4 max-w-xl text-vm-muted md:text-lg">
              Join teams shipping cinematic video without the production tax. Start free,
              invite collaborators when you are ready.
            </p>
            <div className="relative z-[1] mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonPrimary href="#pricing">Generate for free</ButtonPrimary>
              <ButtonSecondary href="#demo">Book a live walkthrough</ButtonSecondary>
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </section>
  );
}
