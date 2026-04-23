"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { HeroFeatureMarquee } from "@/components/HeroFeatureMarquee";
import { ButtonPrimary } from "@/components/ui/Button";
import { fadeUpItem, staggerContainer, springHover } from "@/lib/motion";

export function Hero() {
  return (
    <section className="relative z-[1] flex min-h-[min(74dvh,700px)] flex-col overflow-x-hidden bg-transparent py-14 md:min-h-[min(76dvh,720px)] md:py-16 lg:py-20">
      <Container className="relative flex flex-1 flex-col justify-center">
        <motion.div
          className="mx-auto mt-5 flex max-w-4xl flex-col items-center text-center md:mt-8 lg:mt-10 xl:max-w-5xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={fadeUpItem}
            className="text-balance text-5xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-7xl lg:leading-[1.03] xl:text-8xl xl:leading-[1.02]"
          >
            Video,{" "}
            <span className="vm-text-gradient">directed</span>
            <br className="hidden sm:block" />
            <span className="sm:ml-0"> by you.</span>
          </motion.h1>

          <motion.p
            variants={fadeUpItem}
            className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-vm-muted sm:text-xl md:mt-6 md:text-xl md:leading-relaxed lg:text-2xl"
          >
            Prompt once. Ship motion that looks finished.
          </motion.p>

          <motion.div
            variants={fadeUpItem}
            className="mt-6 md:mt-8"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={springHover}
          >
            <ButtonPrimary
              href="#demo"
              className="h-12 rounded-full px-9 text-base shadow-[0_12px_28px_-14px_rgba(123,92,255,0.55)] md:h-14 md:px-10 md:text-lg"
            >
              Open studio
            </ButtonPrimary>
          </motion.div>

          <HeroFeatureMarquee className="mt-7 md:mt-9" />
        </motion.div>
      </Container>
    </section>
  );
}
