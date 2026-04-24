"use client";

import { Container } from "@/components/layout/Container";
import { PricingStyleGlowFrame } from "@/components/ui/PricingStyleGlowFrame";
import { cn } from "@/lib/cn";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Free Plan",
    subtitle: "For small teams billed monthly",
    price: "$0",
    period: "/ per month",
    cta: "Get Started",
    featured: false,
    features: [
      { label: "Task management", enabled: true },
      { label: "Data encryption", enabled: true },
      { label: "Timeline", enabled: true },
      { label: "Deadline Alerts", enabled: false },
      { label: "Custom workflows", enabled: false },
      { label: "Real-Time Sync", enabled: false },
    ],
  },
  {
    name: "Pro Plan",
    subtitle: "For growing startups billed monthly",
    price: "$25",
    period: "/ per month",
    cta: "Get Started",
    featured: true,
    features: [
      { label: "Task management", enabled: true },
      { label: "Data encryption", enabled: true },
      { label: "Timeline", enabled: true },
      { label: "Deadline Alerts", enabled: true },
      { label: "Custom workflows", enabled: false },
      { label: "Real-Time Sync", enabled: false },
    ],
  },
  {
    name: "Advanced Plan",
    subtitle: "For large companies billed monthly",
    price: "$40",
    period: "/ per month",
    cta: "Get Started",
    featured: false,
    features: [
      { label: "Task management", enabled: true },
      { label: "Data encryption", enabled: true },
      { label: "Timeline", enabled: true },
      { label: "Deadline Alerts", enabled: true },
      { label: "Custom workflows", enabled: true },
      { label: "Real-Time Sync", enabled: true },
    ],
  },
];

export function PricingCompact() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 bg-[#070c1a] py-14 md:py-18"
    >
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4 }}
            className="text-[10px] font-bold uppercase tracking-[0.24em] text-vm-muted"
          >
            Pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mx-auto mt-2 text-balance text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Predictable plans for any team
          </motion.h2>
        </div>
        <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-3 lg:gap-4">
          {tiers.map((t, i) => (
            <motion.article
              key={t.name}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <PricingStyleGlowFrame
                variant={t.featured ? "strong" : "default"}
                edgeStagger={i}
                className="h-full"
              >
                {t.featured && (
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_14%,rgba(123,92,255,0.32),transparent_38%)]" />
                )}
              <div className="relative p-6">
                <h3 className="text-[34px] font-semibold leading-[1.05] tracking-tight text-white md:text-[36px]">
                  {t.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{t.subtitle}</p>

                <div className="mt-7 flex items-end gap-2">
                  <span className="text-[52px] font-semibold leading-none tracking-tight text-white">{t.price}</span>
                  <span className="pb-1 text-base text-white/72">{t.period}</span>
                </div>

                <button
                  type="button"
                  className={cn(
                    "mt-7 h-12 w-full rounded-full border text-base font-semibold leading-none transition",
                    t.featured
                      ? "border-transparent bg-vm-primary text-white"
                      : "border-vm-primary/50 bg-transparent text-white",
                  )}
                >
                  {t.cta}
                </button>
              </div>

              <div className="relative border-t border-white/[0.08] p-6">
                <p className="text-[28px] font-semibold leading-none text-white md:text-[30px]">Features</p>
                <ul className="mt-5 space-y-3">
                  {t.features.map((f) => (
                    <li key={f.label} className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded-full border text-[9px]",
                          f.enabled
                            ? "border-vm-primary/55 bg-vm-primary text-white"
                            : "border-white/25 text-white/35",
                        )}
                        aria-hidden
                      >
                        {f.enabled ? "✓" : "×"}
                      </span>
                      <span className={cn("text-[13px]", f.enabled ? "text-white/80" : "text-white/35")}>
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              </PricingStyleGlowFrame>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
