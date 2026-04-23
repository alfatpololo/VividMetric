"use client";

import { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#050914]/38 shadow-[0_14px_40px_-26px_rgba(0,0,0,0.9)] backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent",
      )}
    >
      <Container className="pt-0 transition-all duration-300 md:pt-0">
        <div
          className={cn(
            "relative mx-auto max-w-[1320px] overflow-hidden transition-all duration-300",
            scrolled
              ? "rounded-none bg-transparent shadow-none before:pointer-events-none before:absolute before:inset-x-10 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent"
              : "rounded-[28px] bg-transparent",
          )}
        >
          <nav className="relative flex h-[70px] items-center justify-between gap-7 px-6 sm:px-7 md:h-[74px] md:px-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={springHover}
            >
              <Link
                href="/"
                className="text-[20px] font-semibold leading-none tracking-tight text-white md:text-[22px]"
              >
                VividMetric
              </Link>
            </motion.div>

            <ul className="hidden max-w-[min(100%,680px)] shrink items-center gap-0 overflow-x-auto rounded-full bg-black/30 p-1.5 md:flex md:justify-center md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden">
              {links.map((l) => (
                <li key={l.href} className="shrink-0">
                  <motion.div
                    className="inline-block"
                    whileHover={{ y: -0.3 }}
                    transition={springHover}
                  >
                    <Link
                      href={l.href}
                      className="block rounded-full px-4 py-2.5 text-sm font-medium text-white/75 transition-colors hover:bg-white/[0.1] hover:text-white lg:px-4.5"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-4 md:flex">
              <Link
                href="#demo"
                className="text-base font-medium text-white/75 transition-colors hover:text-white"
              >
                Sign in
              </Link>
              <ButtonPrimary href="#cta" className="h-11 rounded-full px-6 text-sm shadow-lg shadow-vm-primary/25">
                Get started
              </ButtonPrimary>
            </div>

            <button
              type="button"
              className={cn(
                "flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl md:hidden",
                "bg-white/[0.08] backdrop-blur-md",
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
