"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";

function formatDisplayDate(d: Date) {
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function LiveActivityStrip() {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    setLabel(formatDisplayDate(new Date()));
  }, []);

  return (
    <section
      aria-label="Service status"
      className="border-t border-white/[0.06] bg-[#05070f] py-3 md:py-3.5"
    >
      <Container>
        <p className="text-center text-[11px] leading-relaxed text-white/40 md:text-xs">
          <span className="inline-flex items-center gap-1.5 align-middle">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vm-secondary/50 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-vm-secondary" />
            </span>
            Systems operational
          </span>
          <span className="mx-2 text-white/25" aria-hidden>
            ·
          </span>
          <span className="text-white/50">
            Last updated{label ? `: ${label}` : "…"}
          </span>
        </p>
      </Container>
    </section>
  );
}
