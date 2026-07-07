"use client";

import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { pricing } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent"
          highlight="packages"
          ghost="Pricing"
          subtitle="No hidden fees. Pick a starting point — we'll tailor the details to your goals."
          className="mb-16"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {pricing.map((p, i) => (
            <Reveal key={p.name} i={i}>
              <div
                className={cn(
                  "group relative flex h-full flex-col gap-6 rounded-4xl p-8 transition-transform duration-500 hover:-translate-y-2",
                  p.featured ? "bg-grad-royal text-white shadow-glow" : "glass grad-border"
                )}
              >
                {p.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-white/25 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    Most popular
                  </span>
                )}
                <div>
                  <h3 className={cn("text-lg font-semibold", p.featured ? "text-white" : "text-ink")}>{p.name}</h3>
                  <p className={cn("mt-1 text-sm", p.featured ? "text-white/80" : "text-muted")}>{p.tagline}</p>
                </div>
                <div className="flex items-end gap-1">
                  <span className={cn("font-display text-5xl font-bold", p.featured ? "text-white" : "text-gradient-brand")}>{p.price}</span>
                  {p.price !== "Custom" && (
                    <span className={cn("pb-1.5 text-sm", p.featured ? "text-white/70" : "text-muted")}>/ project</span>
                  )}
                </div>
                <ul className="flex flex-col gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <span className={cn("flex h-5 w-5 items-center justify-center rounded-full", p.featured ? "bg-white/25 text-white" : "bg-emerald/15 text-emerald")}>
                        <Check className="h-3 w-3" />
                      </span>
                      <span className={p.featured ? "text-white" : "text-slate"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2">
                  <Button
                    href="#contact"
                    variant={p.featured ? "ghost" : "primary"}
                    className={cn("w-full justify-center", p.featured && "border border-white/40 bg-white/15 text-white hover:text-white")}
                  >
                    Get started
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
