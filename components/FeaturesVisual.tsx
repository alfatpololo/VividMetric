"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

const features = [
  {
    title: "Text to Video Generation",
    description:
      "Turn simple prompts into cinematic videos instantly, complete with motion, lighting, and scene depth in one fast generation flow.",
    icon: "sparkles",
  },
  {
    title: "Image to Video Animation",
    description:
      "Bring static images to life with AI motion by adding camera movement, layered parallax, and natural transitions from a single frame.",
    icon: "image",
  },
  {
    title: "Video Enhancement",
    description:
      "Upgrade quality, lighting, and style of existing videos with cleaner detail, balanced color, and more polished final output.",
    icon: "video",
  },
  {
    title: "Style & Mode Control",
    description:
      "Choose cinematic, anime, or 3D styles easily, then fine-tune mode behavior to match your brand look across every clip.",
    icon: "sliders",
  },
  {
    title: "Fast Rendering Engine",
    description:
      "Generate videos in seconds with an optimized AI rendering pipeline designed for quick previews and production-ready turnaround.",
    icon: "bolt",
  },
  {
    title: "Multi-format Export",
    description:
      "Export in multiple resolutions and formats so each video is ready for social, ads, websites, and high-quality delivery needs.",
    icon: "download",
  },
] as const;

function FeatureIcon({ kind }: { kind: (typeof features)[number]["icon"] }) {
  const iconClass = "h-5 w-5 text-white/85";

  if (kind === "sparkles") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden>
        <path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M5 3v3M3.5 4.5h3M19 17v2.5M17.75 18.25h2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "image") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden>
        <rect x="3.5" y="5" width="17" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="9" cy="10" r="1.6" fill="currentColor" />
        <path d="M5.5 16l4.5-4 3.5 3 2.5-2 2.5 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "video") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden>
        <rect x="3.5" y="6" width="12.5" height="12" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 10l4.5-2.5v9L16 14v-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "sliders") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden>
        <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="9" cy="6" r="2" fill="currentColor" />
        <circle cx="15" cy="12" r="2" fill="currentColor" />
        <circle cx="11" cy="18" r="2" fill="currentColor" />
      </svg>
    );
  }

  if (kind === "bolt") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden>
        <path d="M13 3L6 13h5l-1 8 8-11h-5l0-7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={iconClass} aria-hidden>
      <path d="M12 4v10M8 10l4 4 4-4M6 18h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FeaturesVisual() {
  return (
    <section
      id="features"
      className="scroll-mt-24 border-t border-white/[0.06] py-14 md:py-20 vm-section-edge-fade"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5 }}
            className="text-[10px] font-bold uppercase tracking-[0.24em] text-vm-muted"
          >
            Features
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mx-auto mt-2 text-balance text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            Powerful AI Video Creation Tools
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-vm-muted md:text-base"
          >
            Production-ready capabilities designed to take ideas from prompt to polished output in one clean workflow.
          </motion.p>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070c1a] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-[border-color,box-shadow,transform]"
            >
              {/* one horizontal + one vertical border light */}
              <motion.span
                className="pointer-events-none absolute top-0 h-px w-20 bg-gradient-to-r from-transparent via-vm-primary/85 to-transparent"
                animate={{ left: ["-20%", "100%"] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "linear", delay: i * 0.08 }}
              />
              <motion.span
                className="pointer-events-none absolute left-0 h-20 w-px bg-gradient-to-b from-transparent via-vm-primary/85 to-transparent"
                animate={{ top: ["-20%", "100%"] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "linear", delay: i * 0.08 }}
              />

              <div className="pointer-events-none absolute inset-x-5 top-6 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent opacity-80" />

              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.16] bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.35),rgba(255,255,255,0.08)_35%,rgba(14,20,38,0.75)_80%)] shadow-[inset_0_1px_4px_rgba(255,255,255,0.22),0_8px_24px_-12px_rgba(0,0,0,0.95)]">
                <FeatureIcon kind={feature.icon} />
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-white/92 md:text-2xl">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{feature.description}</p>
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/[0.05] transition group-hover:ring-vm-primary/35 group-hover:shadow-[0_0_40px_-20px_rgba(123,92,255,0.85)]" />
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
