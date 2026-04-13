"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import {
  staggerContainer,
  fadeUpItem,
  viewportOnce,
  springHover,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

type Tool = {
  name: string;
  icon: React.ReactNode;
};

const tools: Tool[] = [
  {
    name: "Figma",
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
        <circle cx="7" cy="4" r="3" fill="#F24E1E" />
        <circle cx="13" cy="4" r="3" fill="#FF7262" />
        <circle cx="7" cy="10" r="3" fill="#A259FF" />
        <circle cx="13" cy="10" r="3" fill="#1ABCFE" />
        <circle cx="7" cy="16" r="3" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    name: "Adobe CC",
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
        <rect x="1.5" y="1.5" width="17" height="17" rx="4" fill="#FA0F00" />
        <path
          d="M9.2 13.7A4 4 0 1 1 9.2 6.3M11.2 13.7A4 4 0 1 0 11.2 6.3"
          fill="none"
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Slack",
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
        <rect x="1.5" y="7.8" width="7" height="3.2" rx="1.6" fill="#36C5F0" />
        <rect x="4.2" y="1.5" width="3.2" height="7" rx="1.6" fill="#2EB67D" />
        <rect x="8.8" y="9" width="7" height="3.2" rx="1.6" fill="#ECB22E" />
        <rect x="11.5" y="11.8" width="3.2" height="6.7" rx="1.6" fill="#E01E5A" />
      </svg>
    ),
  },
  {
    name: "Notion",
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
        <rect x="2.2" y="2.2" width="15.6" height="15.6" rx="2.2" fill="#111" stroke="#fff" />
        <path d="M6.2 14V6h1.7l3.9 4.9V6h1.9v8h-1.6L8.1 9.1V14H6.2Z" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Google Drive",
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
        <polygon points="7,2 11,2 16,10 12,10" fill="#0F9D58" />
        <polygon points="4,10 7,2 10.5,8 7.5,16" fill="#4285F4" />
        <polygon points="7.5,16 12,10 16,10 11.5,16" fill="#F4B400" />
      </svg>
    ),
  },
  {
    name: "DaVinci",
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
        <circle cx="10" cy="5.6" r="3.4" fill="#38BDF8" />
        <circle cx="6.1" cy="12.8" r="3.4" fill="#22C55E" />
        <circle cx="13.9" cy="12.8" r="3.4" fill="#F97316" />
        <circle cx="10" cy="10.4" r="1.5" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Webhooks",
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
        <path
          d="M6.2 5.2A4 4 0 1 1 13 8.1M13.8 14.8A4 4 0 1 1 7 11.9M4.3 9.9a4 4 0 1 1 3.7 5.4"
          fill="none"
          stroke="#7B5CFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "S3",
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
        <rect x="2.5" y="4.2" width="15" height="3.2" rx="1.2" fill="#FF9900" />
        <rect x="2.5" y="8.4" width="15" height="3.2" rx="1.2" fill="#F59E0B" />
        <rect x="2.5" y="12.6" width="15" height="3.2" rx="1.2" fill="#D97706" />
      </svg>
    ),
  },
];

export function Integrations() {
  return (
    <section className="vm-section">
      <Container>
        <Reveal className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Plays nicely with your stack
          </h2>
          <p className="mt-3 text-vm-muted">
            Push frames, metadata, and approvals straight into the tools your team already lives in.
          </p>
        </Reveal>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 md:gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {tools.map((tool) => (
            <motion.span
              key={tool.name}
              variants={fadeUpItem}
              whileHover={{
                scale: 1.06,
                y: -3,
                boxShadow: "0 20px 48px -16px rgba(123, 92, 255, 0.35)",
              }}
              whileTap={{ scale: 0.97 }}
              transition={springHover}
              className={cn(
                "group relative inline-flex cursor-default items-center gap-2 overflow-hidden rounded-xl border border-white/[0.08] bg-vm-card/80 px-5 py-3 text-sm font-semibold text-white/90 shadow-lg backdrop-blur-sm",
                "transition-colors duration-300 hover:border-vm-primary/35",
              )}
            >
              <span
                className="pointer-events-none absolute inset-0 translate-x-[-130%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
                aria-hidden
              />
              <span className="relative flex items-center gap-2">
                {tool.icon}
                <span>{tool.name}</span>
              </span>
            </motion.span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
