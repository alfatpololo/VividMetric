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
    <footer className="border-t border-white/[0.06] py-8 md:py-9">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2 text-sm font-bold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-vm-primary to-vm-secondary text-xs font-bold">
              V
            </span>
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
