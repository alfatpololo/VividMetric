"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import {
  staggerContainer,
  fadeUpItem,
  viewportOnce,
  springHover,
} from "@/lib/motion";

const quotes = [
  {
    quote:
      "We replaced a week of boardomatic work with two VividMetric sessions. Clients see the idea, not the scaffolding.",
    name: "Elena Park",
    role: "Executive Producer, Northwind Studios",
  },
  {
    quote:
      "The brand locks mean legal actually smiles. We ship more variants without drowning in re-edits.",
    name: "Marcus Reid",
    role: "Head of Content, Lumen Labs",
  },
  {
    quote:
      "Feels like a creative tool first—fast, tactile, and respectful of craft. Not another generic AI toy.",
    name: "Sofia Nguyen",
    role: "Creative Director, Arcadia Media",
  },
];

export function Testimonials() {
  return (
    <section className="vm-section bg-gradient-to-b from-transparent via-vm-primary/[0.04] to-transparent">
      <Container>
        <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            Teams that live in motion
          </h2>
          <p className="mt-4 text-lg text-vm-muted">
            Honest feedback from producers, CDs, and growth leads using VividMetric daily.
          </p>
        </Reveal>

        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {quotes.map((q) => (
            <motion.div
              key={q.name}
              variants={fadeUpItem}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.99 }}
              transition={springHover}
              className="h-full"
            >
              <Card
                hover={false}
                className="group relative flex h-full flex-col overflow-hidden p-8 transition-[border-color,box-shadow] duration-300 hover:border-vm-primary/25 hover:shadow-[0_24px_56px_-28px_rgba(123,92,255,0.2)]"
              >
                <div
                  className="pointer-events-none absolute inset-0 translate-x-[-120%] skew-x-[-14deg] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]"
                  aria-hidden
                />
                <p className="relative flex-1 text-sm leading-relaxed text-white/90 md:text-base">
                  “{q.quote}”
                </p>
                <div className="relative mt-8 border-t border-white/[0.06] pt-6">
                  <p className="font-semibold text-white">{q.name}</p>
                  <p className="mt-1 text-xs text-vm-muted">{q.role}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
