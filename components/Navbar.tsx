"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { ButtonPrimary } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { springHover } from "@/lib/motion";

const links = [
  { label: "Studio", href: "#demo" },
  { label: "Modes", href: "#use-cases" },
  { label: "Gallery", href: "#gallery" },
  { label: "How", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <Container className="pt-5 md:pt-6">
        <div
          className={cn(
            "relative mx-auto max-w-[1280px] overflow-hidden rounded-[26px] border border-white/[0.12]",
            "bg-[#050914]/78 shadow-[0_28px_80px_-42px_rgba(0,0,0,0.95)]",
            "backdrop-blur-2xl",
            "ring-1 ring-inset ring-white/[0.06]",
            "before:pointer-events-none before:absolute before:inset-x-10 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent",
            "after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_50%_-10%,rgba(123,92,255,0.22),transparent_45%)]",
          )}
        >
          <nav className="relative flex h-[64px] items-center justify-between gap-6 px-5 sm:px-6 md:h-[68px] md:px-7">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={springHover}
            >
              <Link
                href="/"
                className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-vm-primary to-vm-secondary text-xs font-bold text-white shadow-lg shadow-vm-primary/30 ring-1 ring-white/20">
                  V
                </span>
                <span>VividMetric</span>
              </Link>
            </motion.div>

            <ul className="hidden max-w-[min(100%,620px)] shrink items-center gap-0 overflow-x-auto rounded-full border border-white/[0.1] bg-black/35 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:flex md:justify-center md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden">
              {links.map((l) => (
                <li key={l.href} className="shrink-0">
                  <motion.div
                    className="inline-block"
                    whileHover={{ y: -0.3 }}
                    transition={springHover}
                  >
                    <Link
                      href={l.href}
                      className="block rounded-full px-3 py-2 text-xs font-medium text-white/68 transition-colors hover:bg-white/[0.1] hover:text-white lg:px-3.5"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-3 md:flex">
              <Link
                href="#demo"
                className="text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                Sign in
              </Link>
              <ButtonPrimary href="#cta" className="h-10 rounded-full px-5 text-xs shadow-lg shadow-vm-primary/25">
                Get started
              </ButtonPrimary>
            </div>

            <button
              type="button"
              className={cn(
                "flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl md:hidden",
                "border border-white/[0.14] bg-white/[0.06] backdrop-blur-md",
                "shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
                "transition-colors hover:bg-white/[0.1]",
              )}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className={cn(
                  "block h-0.5 w-5 rounded-full bg-white/90 transition-transform duration-200",
                  open && "translate-y-2 rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 rounded-full bg-white/90 transition-opacity duration-200",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 rounded-full bg-white/90 transition-transform duration-200",
                  open && "-translate-y-2 -rotate-45",
                )}
              />
            </button>
          </nav>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border-t border-white/[0.1] bg-white/[0.03] backdrop-blur-xl md:hidden"
              >
                <div className="flex flex-col gap-1 px-4 py-4 sm:px-5">
                  {links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="rounded-xl px-3 py-3 text-sm font-medium text-vm-muted transition-colors hover:bg-white/[0.08] hover:text-white"
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                    </Link>
                  ))}
                  <ButtonPrimary href="#cta" className="mt-2 w-full">
                    Get started
                  </ButtonPrimary>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </header>
  );
}
