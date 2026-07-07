"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          eyebrow="What we do"
          title="Services engineered"
          highlight="to convert"
          ghost="Services"
          subtitle="Everything you need to launch a website that looks world-class and drives real results."
          className="mb-16"
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {/* Video feature panel */}
          <Reveal className="lg:row-span-2">
            <div className="group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-4xl grad-border p-7 text-white shadow-card">
              <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="none">
                <source src="/video/services.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-royal/90 via-royal/40 to-transparent" />
              <div className="relative">
                <h3 className="font-display text-2xl font-bold">Design meets engineering</h3>
                <p className="mt-2 text-sm text-white/85">
                  One team for strategy, design, motion, and code — so nothing gets lost in handoff.
                </p>
                <div className="mt-5">
                  <Button href="#contact" variant="ghost" className="border border-white/40 bg-white/10 text-white hover:text-white">
                    Get a quote
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Service cards */}
          {services.map((s, i) => (
            <Reveal key={s.title} i={i % 3}>
              <TiltCard className="group h-full">
                <div className="relative flex h-full flex-col gap-3 overflow-hidden rounded-3xl glass grad-border p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-brand text-white shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{s.desc}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-slate">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
