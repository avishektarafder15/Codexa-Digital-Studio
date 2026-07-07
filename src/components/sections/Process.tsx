"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { process } from "@/lib/content";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const height = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), {
    stiffness: 120,
    damping: 30,
  });

  return (
    <section id="process" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          eyebrow="How we work"
          title="From idea to launch,"
          highlight="beautifully"
          ghost="Process"
          subtitle="A proven eight-step process that keeps you informed and the outcome exceptional."
          className="mb-16"
        />

        {/* Video feature banner */}
        <Reveal className="mx-auto mb-16 max-w-4xl">
          <div className="relative aspect-[21/9] overflow-hidden rounded-4xl grad-border shadow-card">
            <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="none">
              <source src="/video/work.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-tr from-electric/70 via-royal/30 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <div className="font-display text-2xl font-bold">A calm, transparent workflow</div>
              <div className="mt-1 text-sm text-white/85">Weekly updates · clear milestones · zero surprises</div>
            </div>
          </div>
        </Reveal>

        <div ref={ref} className="relative mx-auto max-w-4xl">
          <div className="absolute left-[27px] top-0 h-full w-px bg-line md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            style={{ height }}
            className="absolute left-[27px] top-0 w-px bg-grad-candy md:left-1/2 md:-translate-x-1/2"
          />

          <ul className="flex flex-col gap-10">
            {process.map((p, i) => (
              <li
                key={p.step}
                className={`relative flex items-center gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <span className="absolute left-[27px] z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-grad-brand shadow-glow ring-4 ring-paper md:left-1/2" />
                <div className="hidden md:block md:w-1/2" />
                <Reveal i={i % 2} className="w-full pl-14 md:w-1/2 md:px-10">
                  <div className="group rounded-3xl glass grad-border p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad-brand text-white shadow-glow">
                        <Icon name={p.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-display text-4xl font-bold text-ink/10 transition-colors group-hover:text-ink/20">
                        {p.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-sm text-muted">{p.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
