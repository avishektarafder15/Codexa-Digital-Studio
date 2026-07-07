"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { whyChoose } from "@/lib/content";

export function WhyChoose() {
  return (
    <section id="why" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          eyebrow="Why choose us"
          title="The Codexa"
          highlight="difference"
          ghost="Why"
          subtitle="Design agencies are everywhere. Here's what makes working with us feel different."
          className="mb-16"
        />

        <div className="grid gap-5 md:grid-cols-2">
          {whyChoose.map((w, i) => (
            <Reveal key={w.title} i={i % 2}>
              <div className="group relative flex items-start gap-5 overflow-hidden rounded-3xl glass grad-border p-8">
                <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-grad-sunset opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-grad-brand text-white shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <Icon name={w.icon} className="h-6 w-6" />
                </span>
                <div className="relative">
                  <h3 className="text-xl font-semibold text-ink">{w.title}</h3>
                  <p className="mt-2 text-slate">{w.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
