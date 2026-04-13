"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { springHover } from "@/lib/motion";

type Logo = {
  name: string;
  src: string;
  width: number;
  height: number;
  /** Satu warna putih di dark UI (bukan logo full-color) */
  monoWhite?: boolean;
};

/** Rasterized from Wikimedia Commons SVGs (trademarks belong to respective owners). */
const logos: Logo[] = [
  { name: "Adobe", src: "/brands/adobe.png", width: 167, height: 44 },
  { name: "Marvel", src: "/brands/marvel.png", width: 109, height: 44 },
  {
    name: "Universal Pictures",
    src: "/brands/universal.png",
    width: 96,
    height: 52,
    monoWhite: true,
  },
  {
    name: "Disney",
    src: "/brands/disney.png",
    width: 73,
    height: 52,
    monoWhite: true,
  },
  { name: "Spotify", src: "/brands/spotify.png", width: 146, height: 44 },
  { name: "Netflix", src: "/brands/netflix.png", width: 163, height: 44 },
];

export function SocialProof() {
  return (
    <section className="vm-section-tight border-y border-white/[0.04] bg-vm-surface/30">
      <Container>
        <Reveal>
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-vm-muted">
            Trusted by creative teams at
          </p>
        </Reveal>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-14">
          {logos.map((logo) => (
            <motion.div
              key={logo.name}
              className="flex cursor-default items-center justify-center rounded-xl px-1 py-1"
              initial={{ opacity: 0.55 }}
              whileHover={{
                opacity: 1,
                scale: 1.08,
                y: -3,
              }}
              whileTap={{ scale: 0.96 }}
              transition={springHover}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className={cn(
                  "h-8 w-auto md:h-9",
                  logo.monoWhite &&
                    "[filter:brightness(0)_invert(1)] contrast-[1.08]",
                )}
                sizes="(max-width: 768px) 40vw, 200px"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
