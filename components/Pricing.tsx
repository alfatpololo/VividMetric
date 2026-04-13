"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { ButtonPrimary, ButtonSecondary } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import {
  staggerContainer,
  fadeUpItem,
  viewportOnce,
  springHover,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

const tiers = [
  {
    name: "Studio",
    price: "$49",
    period: "/mo",
    desc: "For freelancers and small pods shipping weekly content.",
    features: ["1080p exports", "3 seats", "Standard models", "Email support"],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Team",
    price: "$149",
    period: "/mo",
    desc: "Shared workspaces, 4K, and governance for growing brands.",
    features: [
      "4K + HDR",
      "10 seats",
      "Brand kits & locks",
      "Slack + SSO",
      "Priority support",
    ],
    cta: "Get Team",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "Global rollouts, API, and dedicated creative success.",
    features: ["Unlimited seats", "VPC options", "Custom models", "24/7 TAM"],
    cta: "Talk to us",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="vm-section">
      <Container>
        <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            Simple seats. Serious output.
          </h2>
          <p className="mt-4 text-lg text-vm-muted">
            Upgrade when your pipeline does. No surprise overages on experimentation.
          </p>
        </Reveal>

        <motion.div
          className="grid gap-6 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              variants={fadeUpItem}
              whileHover={{
                y: -8,
                boxShadow: tier.highlighted
                  ? "0 32px 90px -24px rgba(123, 92, 255, 0.55)"
                  : "0 28px 70px -28px rgba(123, 92, 255, 0.22)",
              }}
              whileTap={{ scale: 0.985 }}
              transition={springHover}
              className={cn(
                "group relative flex cursor-default flex-col overflow-hidden rounded-3xl border p-8 transition-colors duration-300",
                tier.highlighted
                  ? "border-vm-primary/40 bg-gradient-to-b from-vm-primary/15 to-vm-card/90 shadow-[0_24px_80px_-24px_rgba(123,92,255,0.45)]"
                  : "border-white/[0.08] bg-vm-card/70 hover:border-vm-primary/30",
              )}
            >
              <div
                className="pointer-events-none absolute inset-0 translate-x-[-125%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[125%]"
                aria-hidden
              />
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 z-[1] -translate-x-1/2 rounded-full border border-vm-primary/40 bg-vm-bg px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-vm-secondary">
                  Most popular
                </span>
              )}
              <div className="relative">
              <h3 className="text-lg font-bold text-white">{tier.name}</h3>
              <p className="mt-2 text-sm text-vm-muted">{tier.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">{tier.price}</span>
                {tier.period && (
                  <span className="text-sm text-vm-muted">{tier.period}</span>
                )}
              </div>
              <ul className="mt-8 flex flex-1 flex-col gap-3 text-sm text-white/85">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-vm-secondary">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                {tier.highlighted ? (
                  <ButtonPrimary href="#cta" className="w-full">
                    {tier.cta}
                  </ButtonPrimary>
                ) : (
                  <ButtonSecondary href="#cta" className="w-full">
                    {tier.cta}
                  </ButtonSecondary>
                )}
              </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
