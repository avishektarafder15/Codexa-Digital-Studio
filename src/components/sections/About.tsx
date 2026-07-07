"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { timeline, skills } from "@/lib/content";
import { site } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          eyebrow="About the studio"
          title="A studio obsessed"
          highlight="with craft"
          ghost="Studio"
          subtitle="We blend brand strategy, cinematic motion, and clean engineering to build sites that feel like experiences — and perform like sales machines."
          align="left"
          className="mb-16"
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Image collage */}
          <Reveal className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-4xl glass grad-border">
                <Image src="/img/office.jpg" alt="Codexa team collaborating in a bright studio" fill sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-3xl glass grad-border">
                <Image src="/img/workspace.jpg" alt="Designer workspace with laptop" fill sizes="22vw" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-3xl glass grad-border">
                <Image src="/img/team.jpg" alt="Team meeting and handshake" fill sizes="22vw" className="object-cover" />
              </div>
            </div>
            {/* floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl bg-grad-royal px-5 py-3 text-white shadow-glow"
            >
              <span className="font-display text-3xl font-bold">7+</span>
              <span className="text-xs leading-tight">years crafting<br />premium sites</span>
            </motion.div>
          </Reveal>

          {/* Story + skills + timeline */}
          <div className="flex flex-col gap-8">
            <Reveal className="rounded-4xl glass grad-border p-8">
              <p className="text-lg leading-relaxed text-slate">
                {site.name} started with a simple belief: a website should do more than
                exist — it should <span className="font-semibold text-ink">move people</span>. We&apos;ve
                grown from single landing pages into a full-service studio shipping premium sites
                for founders and brands worldwide, and now a curated marketplace of websites ready to launch.
              </p>
            </Reveal>

            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill, i) => (
                <Reveal key={skill} i={i} as="span">
                  <span className="inline-flex rounded-full border border-line bg-white/70 px-4 py-2 text-sm text-slate shadow-soft transition-colors hover:border-royal/50 hover:text-royal">
                    {skill}
                  </span>
                </Reveal>
              ))}
            </div>

            {/* Timeline */}
            <div className="relative pt-2">
              <div className="absolute bottom-2 left-[7px] top-4 w-px bg-gradient-to-b from-royal via-electric to-transparent" />
              <ul className="flex flex-col gap-6">
                {timeline.map((t, i) => (
                  <Reveal key={t.year} i={i} as="li">
                    <div className="relative flex gap-6 pl-8">
                      <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-grad-brand shadow-glow ring-4 ring-paper" />
                      <div>
                        <span className="font-display text-sm font-semibold text-royal">{t.year}</span>
                        <h3 className="mt-0.5 text-base font-semibold text-ink">{t.title}</h3>
                        <p className="mt-0.5 text-sm text-muted">{t.body}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
