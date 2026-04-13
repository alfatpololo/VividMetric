"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { ButtonPrimary } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { springHover } from "@/lib/motion";

const links = [
  { label: "Product", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <Container className="pt-3 md:pt-4">
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl border border-white/[0.14]",
            "bg-vm-bg/[0.52] shadow-[0_20px_56px_-16px_rgba(0,0,0,0.65)]",
            "backdrop-blur-2xl backdrop-saturate-150",
            "supports-[backdrop-filter]:bg-vm-bg/[0.38]",
            "ring-1 ring-inset ring-white/[0.08]",
            "before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/35 before:to-transparent",
          )}
        >
          <nav className="relative flex h-[60px] items-center justify-between gap-6 px-4 sm:px-5 md:h-[64px] md:px-6">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={springHover}
            >
              <Link
                href="/"
                className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-vm-primary to-vm-secondary text-sm font-bold text-white shadow-lg shadow-vm-primary/30 ring-1 ring-white/20">
                  V
                </span>
                <span>VividMetric</span>
              </Link>
            </motion.div>

            <ul className="hidden items-center gap-0.5 rounded-full border border-white/[0.1] bg-white/[0.05] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md md:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <motion.div
                    className="inline-block"
                    whileHover={{ y: -0.5 }}
                    transition={springHover}
                  >
                    <Link
                      href={l.href}
                      className="block rounded-full px-4 py-2 text-sm font-medium text-vm-muted transition-colors hover:bg-white/[0.1] hover:text-white"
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
                className="text-sm font-medium text-vm-muted transition-colors hover:text-white"
              >
                Sign in
              </Link>
              <ButtonPrimary href="#pricing" className="h-10 px-5 text-xs shadow-lg shadow-vm-primary/20">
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
                  <ButtonPrimary href="#pricing" className="mt-2 w-full">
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
