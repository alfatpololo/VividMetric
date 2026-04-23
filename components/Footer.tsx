"use client";

import Link from "next/link";
import { Container } from "@/components/layout/Container";

const links = [
  { label: "Studio", href: "#demo" },
  { label: "Modes", href: "#use-cases" },
  { label: "Gallery", href: "#gallery" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Teams", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "Privacy", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-8 md:py-9 vm-section-edge-fade">
      <Container>
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-6 px-6 sm:flex-row sm:px-7 md:px-8">
          <Link
            href="/"
            className="text-[20px] font-semibold leading-none tracking-tight text-white md:text-[22px]"
          >
            VividMetric
          </Link>
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-vm-muted">
            {links.map((l) => (
              <Link key={l.href + l.label} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-white/35">© {new Date().getFullYear()}</p>
        </div>
      </Container>
    </footer>
  );
}
