"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { ButtonPrimary } from "@/components/ui/Button";
import { fadeUpItem, staggerContainer, springHover } from "@/lib/motion";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-16 pb-12 md:pt-20 md:pb-16 lg:pt-24 lg:pb-20">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[min(28rem,75vw)] w-[min(48rem,130%)] max-w-none -translate-x-1/2 -translate-y-1/4 rounded-[100%] bg-[#7b5cff]/[0.18] blur-[100px]"
        aria-hidden
      />

      <Container className="relative z-10">
        <motion.div
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={fadeUpItem}
            className="text-balance text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.05]"
          >
            Video,{" "}
            <span className="vm-text-gradient">directed</span>
            <br className="hidden sm:block" />
            <span className="sm:ml-0"> by you.</span>
          </motion.h1>

          <motion.p
            variants={fadeUpItem}
            className="mt-8 max-w-md text-pretty text-base text-vm-muted md:mt-10 md:text-lg"
          >
            Prompt once. Ship motion that looks finished.
          </motion.p>

          <motion.div
            variants={fadeUpItem}
            className="mt-10 md:mt-12"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={springHover}
          >
            <ButtonPrimary href="#demo" className="h-12 px-9 text-sm md:h-14 md:px-10 md:text-base">
              Open studio
            </ButtonPrimary>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
