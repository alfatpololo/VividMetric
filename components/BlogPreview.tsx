"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { PricingStyleGlowFrame } from "@/components/ui/PricingStyleGlowFrame";

const posts = [
  {
    title: "Shipping faster with prompt libraries",
    description: "How teams template looks and guardrails so every render stays on-brand.",
    date: "Apr 18, 2026",
    dateTime: "2026-04-18",
    tag: "Workflow",
    mediaType: "video" as const,
    mediaSrc: "/gallery/clip-03.mp4",
    href: "#",
  },
  {
    title: "From storyboard to motion in one afternoon",
    description: "A lightweight workflow for squads that need hero clips without a full edit bay.",
    date: "Apr 9, 2026",
    dateTime: "2026-04-09",
    tag: "Case Study",
    mediaType: "image" as const,
    mediaSrc: "/hero-studio-illustration.png",
    href: "#",
  },
  {
    title: "What we learned running GPU queues at scale",
    description: "Latency, retries, and graceful degradation from our rendering pipeline.",
    date: "Mar 27, 2026",
    dateTime: "2026-03-27",
    tag: "Engineering",
    mediaType: "video" as const,
    mediaSrc: "/gallery/clip-08.mp4",
    href: "#",
  },
] as const;

export function BlogPreview() {
  return (
    <section
      id="blog"
      aria-label="From the blog"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/[0.06] bg-[#05070f] py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_44%_at_14%_0%,rgba(123,92,255,0.15),transparent_60%),radial-gradient(ellipse_56%_38%_at_88%_100%,rgba(0,212,255,0.08),transparent_62%)]"
        aria-hidden
      />
      <Container className="min-w-0">
        <div className="mx-auto max-w-2xl px-1 text-center sm:px-0">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4 }}
            className="text-[11px] font-medium uppercase tracking-[0.2em] text-vm-muted"
          >
            Journal
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: 0.04 }}
            className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl md:leading-[1.12]"
          >
            From the product team
          </motion.h2>
        </div>

        <div className="mx-auto mt-16 grid w-full min-w-0 max-w-6xl grid-cols-1 gap-8 px-1 sm:gap-10 sm:px-0 md:mt-20 md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:gap-x-8 lg:gap-y-12">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              className="h-full min-w-0"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <PricingStyleGlowFrame
                variant={i === 1 ? "strong" : "default"}
                edgeStagger={i}
                className="h-full"
              >
                <Link
                  href={post.href}
                  className="group relative block h-full min-w-0 max-w-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl border-b border-white/[0.08] bg-[#060b18]">
                    {post.mediaType === "video" ? (
                      <video
                        src={post.mediaSrc}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        muted
                        autoPlay
                        loop
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <img
                        src={post.mediaSrc}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/[0.14] bg-black/45 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
                        {post.tag}
                      </span>
                      <time
                        className="rounded-full border border-white/[0.1] bg-black/40 px-2 py-1 text-[10px] font-medium tabular-nums text-white/65 backdrop-blur-sm"
                        dateTime={post.dateTime}
                      >
                        {post.date}
                      </time>
                    </div>
                  </div>

                  <div className="px-5 py-6 sm:px-6 sm:py-7 md:px-6 md:py-7 lg:px-7 lg:py-8">
                    <h3 className="text-pretty text-lg font-medium leading-snug tracking-tight text-white md:text-xl">
                      <span className="break-words transition-colors group-hover:text-white/90">{post.title}</span>
                    </h3>
                    <p className="mt-4 text-pretty text-sm leading-relaxed text-white/50 md:text-[15px]">
                      {post.description}
                    </p>
                  </div>
                </Link>
              </PricingStyleGlowFrame>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
