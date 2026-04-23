"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

const testimonials = [
  {
    quote: "We cut review cycles from hours to minutes.",
    person: "Head of Content",
    company: "Growth-stage brand",
    src: "/gallery/clip-02.mp4",
    poster: "/hero-studio-illustration.png",
  },
  {
    quote: "Feels like a real edit suite, not another toy AI.",
    person: "Creative Lead",
    company: "In-house studio",
    src: "/gallery/clip-05.mp4",
    poster: "/03.jpg",
  },
  {
    quote: "Our campaign turnaround is faster without sacrificing taste.",
    person: "Brand Director",
    company: "DTC commerce team",
    src: "/gallery/clip-08.mp4",
    poster: "/hero-studio-illustration.png",
  },
] as const;

const AUTO_ADVANCE_MS = 5200;

export function VideoTestimonials() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const item = testimonials[active]!;

  return (
    <section
      id="stories"
      aria-label="Customer stories"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/[0.06] bg-[#05070f] py-16 md:py-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_48%_at_20%_0%,rgba(123,92,255,0.2),transparent_60%),radial-gradient(ellipse_64%_42%_at_86%_100%,rgba(0,212,255,0.12),transparent_64%)]"
        aria-hidden
      />
      <Container className="min-w-0">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4 }}
            className="text-[11px] font-medium uppercase tracking-[0.2em] text-vm-muted"
          >
            Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: 0.04 }}
            className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl md:leading-[1.12]"
          >
            Teams in the studio
          </motion.h2>
        </div>

        <div className="mx-auto mt-10 w-full max-w-[min(1280px,100%)]">
          <div className="relative min-h-[66vh] overflow-hidden rounded-[26px] border border-white/[0.12] bg-black shadow-[0_30px_90px_-34px_rgba(0,0,0,0.95),0_0_70px_-30px_rgba(123,92,255,0.35)] md:min-h-[74vh]">
            <AnimatePresence mode="wait">
              <motion.video
                key={item.src}
                className="absolute inset-0 h-full w-full object-cover"
                src={item.src}
                poster={item.poster}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(1,3,8,0.88)_0%,rgba(1,3,8,0.35)_42%,rgba(1,3,8,0.12)_68%,rgba(1,3,8,0.35)_100%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_40%_at_50%_110%,rgba(123,92,255,0.24),transparent_68%)]" />

            <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${active}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="max-w-3xl"
                >
                  <p className="text-pretty text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
                    "{item.quote}"
                  </p>
                  <p className="mt-3 text-sm text-white/72 sm:text-base">
                    {item.person} · {item.company}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2 rounded-full border border-white/[0.14] bg-black/35 px-2 py-1.5 backdrop-blur-md sm:bottom-8 sm:right-8">
              {testimonials.map((t, i) => (
                <button
                  key={t.src}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-all",
                    i === active ? "w-7 bg-white" : "bg-white/40 hover:bg-white/65",
                  )}
                  aria-label={`Show story ${i + 1}`}
                  aria-current={i === active}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
