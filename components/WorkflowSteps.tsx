"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { viewportOnce, springHover } from "@/lib/motion";

const steps = [
  {
    n: "01",
    title: "Brief in plain language",
    desc: "Drop a script, shot list, or rough idea—VividMetric structures it into scenes.",
  },
  {
    n: "02",
    title: "Dial the look",
    desc: "Choose lenses, grade, and motion grammar. Lock brand colors and supers.",
  },
  {
    n: "03",
    title: "Generate & refine",
    desc: "Iterate on beats, swap angles, and export masters plus social crops.",
  },
];

export function WorkflowSteps() {
  return (
    <section id="workflow" className="vm-section border-t border-white/[0.04] bg-vm-surface/20">
      <Container>
        <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            A workflow that stays out of your way
          </h2>
          <p className="mt-4 text-lg text-vm-muted">
            Three calm steps from idea to pixels—no timeline archaeology required.
          </p>
        </Reveal>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-[19px] top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-vm-primary/50 via-vm-secondary/30 to-transparent md:block" />

          <motion.ul
            className="space-y-10 md:space-y-14"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={{
              visible: { transition: { staggerChildren: 0.12 } },
              hidden: {},
            }}
          >
            {steps.map((s) => (
              <motion.li
                key={s.n}
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="relative flex flex-col gap-4 md:flex-row md:items-start md:gap-10"
              >
                <div className="flex items-center gap-4 md:w-40 md:shrink-0 md:flex-col md:items-start">
                  <motion.span
                    className="flex h-10 w-10 cursor-default items-center justify-center rounded-xl border border-vm-primary/30 bg-vm-primary/15 text-sm font-bold text-vm-secondary md:ml-0"
                    whileHover={{
                      scale: 1.08,
                      boxShadow: "0 0 28px -2px rgba(123, 92, 255, 0.5)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={springHover}
                  >
                    {s.n}
                  </motion.span>
                  <span className="md:hidden text-xs font-semibold uppercase tracking-wider text-vm-muted">
                    Step {s.n}
                  </span>
                </div>
                <motion.div
                  className="group vm-card-surface relative flex-1 cursor-default overflow-hidden border border-white/[0.06] p-6 transition-colors duration-300 hover:border-vm-primary/25 md:p-8"
                  whileHover={{ y: -4, boxShadow: "0 20px 50px -24px rgba(123, 92, 255, 0.2)" }}
                  whileTap={{ scale: 0.995 }}
                  transition={springHover}
                >
                  <div
                    className="pointer-events-none absolute inset-0 translate-x-[-120%] skew-x-[-14deg] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]"
                    aria-hidden
                  />
                  <div className="relative">
                    <h3 className="text-xl font-bold text-white md:text-2xl">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-vm-muted md:text-base">
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
}
