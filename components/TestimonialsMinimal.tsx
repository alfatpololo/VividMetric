"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

type TeamMember = {
  name: string;
  role: string;
  quote: string;
  image: string;
};

const members: TeamMember[] = [
  {
    name: "Ava Morrison",
    role: "Creative Director, Pixel Harbor",
    quote:
      "We moved from rough concepts to presentation-ready edits in a single session. The team now ships ideas with far more confidence.",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=640&q=80",
  },
  {
    name: "Noah Bennett",
    role: "Motion Lead, Northline Studio",
    quote:
      "The visual controls feel intentional. We can test cinematic, anime, and branded looks quickly without sacrificing output quality.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=640&q=80",
  },
  {
    name: "Mina Rahman",
    role: "Head of Content, Arclight Media",
    quote:
      "Our approval cycle dropped dramatically. Teams across growth and creative now collaborate in one flow and publish on schedule.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=640&q=80",
  },
  {
    name: "Leo Carter",
    role: "Product Marketing, Vanta Labs",
    quote:
      "What felt like multiple tools is now one polished workspace. We iterate faster and still keep a premium visual standard.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=640&q=80",
  },
];

export function TestimonialsMinimal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const lastScrollY = useRef(0);
  const lastSwitchY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const inSection = rect.top < viewportH * 0.62 && rect.bottom > viewportH * 0.38;

      const deltaY = window.scrollY - lastScrollY.current;
      const absDelta = Math.abs(deltaY);
      lastScrollY.current = window.scrollY;

      if (!inSection || absDelta < 8) return;
      if (Math.abs(window.scrollY - lastSwitchY.current) < 120) return;

      const nextDirection: 1 | -1 = deltaY > 0 ? 1 : -1;
      lastSwitchY.current = window.scrollY;
      setDirection(nextDirection);
      setActiveIdx((prev) => {
        if (nextDirection === 1) return Math.min(members.length - 1, prev + 1);
        return Math.max(0, prev - 1);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = members[activeIdx]!;

  const layerSets = [
    [
      "left-1 top-2",
      "left-12 -top-4",
      "left-[-18px] top-20",
      "left-16 top-36",
      "left-24 -bottom-5",
      "-right-2 top-10",
      "right-8 top-28",
      "right-[-14px] bottom-8",
    ],
    [
      "left-3 top-6",
      "left-[-14px] top-28",
      "left-10 bottom-4",
      "left-24 top-0",
      "right-[-8px] top-14",
      "right-7 top-32",
      "right-[-18px] bottom-14",
      "right-18 -bottom-4",
    ],
    [
      "left-[-10px] top-12",
      "left-14 top-[-8px]",
      "left-4 bottom-8",
      "left-28 top-30",
      "right-1 top-4",
      "right-[-16px] top-24",
      "right-10 bottom-2",
      "right-[-10px] bottom-20",
    ],
    [
      "left-2 top-0",
      "left-[-15px] top-18",
      "left-18 top-34",
      "left-8 bottom-3",
      "right-3 top-12",
      "right-[-14px] top-34",
      "right-16 bottom-0",
      "right-[-8px] bottom-16",
    ],
  ] as const;
  const ghostPositions = layerSets[activeIdx % layerSets.length];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="scroll-mt-24 overflow-hidden border-t border-white/[0.06] py-10 md:py-12"
      aria-label="What teams say"
    >
      <Container>
        <div className="relative mt-8 min-h-[116vh] md:mt-10 md:min-h-[122vh]">
          <div className="sticky top-0 flex h-screen items-center">
            <div className="mx-auto grid w-full max-w-5xl items-center gap-8 md:grid-cols-[340px_1fr] md:gap-16">
              <div className="relative mx-auto h-[280px] w-[280px] md:h-[320px] md:w-[320px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`ghost-${activeIdx}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="pointer-events-none absolute inset-0"
                  >
                    {ghostPositions.map((p, idx) => (
                      <motion.span
                        key={`${p}-${idx}`}
                        className={`absolute h-[92px] w-[92px] rounded-xl border border-white/[0.08] bg-vm-primary/[0.14] blur-[1px] ${p}`}
                        initial={{ opacity: 0, scale: 0.93 }}
                        animate={{ opacity: 0.1 + (idx % 3) * 0.03, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.32, delay: idx * 0.02 }}
                      />
                    ))}
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative h-[170px] w-[170px] overflow-hidden rounded-2xl border border-white/[0.12] bg-black/40 shadow-[0_0_60px_-30px_rgba(123,92,255,0.6)] md:h-[188px] md:w-[188px]">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.img
                        key={current.image}
                        src={current.image}
                        alt={current.name}
                        custom={direction}
                        initial={{ opacity: 0, y: direction === 1 ? -52 : 52, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: direction === 1 ? 52 : -52, scale: 0.98 }}
                        transition={{ duration: 0.34, ease: "easeOut" }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="min-h-[220px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${current.name}-${activeIdx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.34 }}
                  >
                    <p className="text-5xl leading-none text-vm-primary">“</p>
                    <blockquote className="mt-2 max-w-2xl text-balance text-2xl font-medium leading-tight text-white md:text-[33px]">
                      {current.quote}
                    </blockquote>
                    <figcaption className="mt-6 text-sm">
                      <p className="font-semibold text-white">{current.name}</p>
                      <p className="mt-1 text-white/55">{current.role}</p>
                    </figcaption>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
