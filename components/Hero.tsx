"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { ButtonPrimary, ButtonSecondary } from "@/components/ui/Button";
import { staggerContainer, fadeUpItem, springHover } from "@/lib/motion";

/** Harus sama dengan piksel file `public/hero-studio-illustration.png` (cek dengan Preview / sips). */
const HERO_IMG = {
  w: 813,
  h: 512,
} as const;

const HERO_ILLUSTRATION = "/hero-studio-illustration.png" as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-12 pb-8 md:pt-16 md:pb-12 lg:pt-20">
      {/* Soft purple “lamp” wash — blurred orbs, non-interactive */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[min(32rem,85vw)] -translate-y-1/4"
        aria-hidden
      >
        <motion.div
          className="absolute left-1/2 top-0 h-[min(28rem,70vw)] w-[min(56rem,140%)] max-w-none -translate-x-1/2 rounded-[100%] bg-[#7b5cff]/[0.22] blur-[100px]"
          animate={{ opacity: [0.45, 0.65, 0.45] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute left-[8%] top-[20%] h-48 w-48 rounded-full bg-[#6546e8]/15 blur-[72px] md:h-64 md:w-64" />
        <div className="absolute right-[5%] top-[35%] h-40 w-56 rounded-full bg-[#7b5cff]/12 blur-[80px] md:h-52 md:w-72" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-1/3 bg-gradient-to-b from-transparent via-vm-bg/20 to-vm-bg/80"
        aria-hidden
      />

      <Container className="relative z-10">
        <motion.div
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={fadeUpItem}
            className="vm-badge mb-8 cursor-default"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={springHover}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-vm-secondary shadow-[0_0_12px_#00D4FF]" />
            Now with cinematic 4K output
          </motion.span>

          <motion.h1
            variants={fadeUpItem}
            className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            Turn words into{" "}
            <span className="vm-text-gradient">stunning videos</span>
          </motion.h1>

          <motion.p
            variants={fadeUpItem}
            className="mt-6 max-w-xl text-base leading-relaxed text-vm-muted sm:text-lg"
          >
            Describe a scene, pick a visual language, and let VividMetric render
            production-ready motion—optimized for campaigns, social, and brand
            storytelling.
          </motion.p>

          <motion.div
            variants={fadeUpItem}
            className="mt-10 flex w-full flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center sm:justify-center"
          >
            <ButtonPrimary href="#pricing" className="w-full sm:w-auto">
              Generate for free
            </ButtonPrimary>
            <ButtonSecondary href="#demo" className="w-full sm:w-auto">
              Watch demo
            </ButtonSecondary>
          </motion.div>
        </motion.div>

        <motion.div
          id="demo"
          className="mt-14 md:mt-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="group vm-gradient-ring relative mx-auto w-fit max-w-[calc(100vw-1.5rem)] cursor-default overflow-hidden rounded-3xl border border-white/[0.08] bg-vm-surface/50 shadow-2xl shadow-black/40"
            whileHover={{
              y: -6,
              scale: 1.01,
              boxShadow: "0 32px 80px -28px rgba(123, 92, 255, 0.28)",
            }}
            whileTap={{ scale: 0.995 }}
            transition={springHover}
          >
            <div
              className="pointer-events-none absolute inset-0 translate-x-[-110%] skew-x-[-14deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[110%]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(123, 92, 255, 0.2), transparent)",
              }}
            />
            <div className="relative z-[1] p-2 sm:p-2.5 md:p-3">
              {/*
                unoptimized = file PNG sama persis (tanpa re-encode / resize next/image).
                Lebar tampilan max = lebar aset: tidak di-upscale jadi tidak “beda” dari Preview/Figma.
              */}
              <Image
                src={HERO_ILLUSTRATION}
                alt="Studio interface: prompt, visual style presets, duration settings, and video preview while generating"
                width={HERO_IMG.w}
                height={HERO_IMG.h}
                unoptimized
                priority
                className="block h-auto max-w-full rounded-none"
                style={{
                  width: `min(100%, ${HERO_IMG.w}px)`,
                  height: "auto",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
