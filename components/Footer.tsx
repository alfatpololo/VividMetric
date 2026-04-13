"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { springHover } from "@/lib/motion";

const cols = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Changelog", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: "#" },
      { label: "API", href: "#" },
      { label: "Security", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-vm-bg/80 py-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.2fr_2fr]">
          <div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={springHover}
              className="inline-flex"
            >
              <Link href="/" className="flex items-center gap-2 text-lg font-bold">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-vm-primary to-vm-secondary text-sm font-bold">
                  V
                </span>
                VividMetric
              </Link>
            </motion.div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-vm-muted">
              AI video generation for teams who care how things look, sound, and ship.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-xs font-semibold uppercase tracking-wider text-vm-muted">
                  {c.title}
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <motion.div
                        className="inline-block"
                        whileHover={{ x: 3 }}
                        transition={springHover}
                      >
                        <Link
                          href={l.href}
                          className="text-white/70 transition-colors hover:text-white"
                        >
                          {l.label}
                        </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-vm-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} VividMetric. All rights reserved.</p>
          <p className="text-white/40">Built for creative platforms—not speculation.</p>
        </div>
      </Container>
    </footer>
  );
}
