"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, LayoutGroup } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";

const filters = ["All", "Business", "E-commerce", "Portfolio", "Landing"] as const;

export function Portfolio() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Websites we're"
          highlight="proud of"
          ghost="Work"
          subtitle="A glimpse at recent projects — each engineered around a single business goal."
          className="mb-12"
        />

        {/* Filters */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              data-cursor
              className={cn(
                "relative rounded-full px-5 py-2 text-sm font-medium transition-colors",
                active === f ? "text-white" : "text-slate hover:text-ink"
              )}
            >
              {active === f && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-grad-brand shadow-glow"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{f}</span>
            </button>
          ))}
        </div>

        <LayoutGroup>
          <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => (
                <ProjectCard key={p.title} project={p} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      href="#contact"
      layout
      data-cursor="View"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-3xl glass grad-border"
    >
      {/* Live preview in a browser mockup */}
      <div className="relative m-3 aspect-[4/3] overflow-hidden rounded-2xl bg-ink/5">
        {/* browser chrome */}
        <div className="absolute inset-x-0 top-0 z-10 flex h-7 items-center gap-1.5 bg-white/80 px-3 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-pink/70" />
          <span className="h-2 w-2 rounded-full bg-amber/70" />
          <span className="h-2 w-2 rounded-full bg-emerald/70" />
          <span className="ml-2 h-3 flex-1 rounded-full bg-ink/5" />
        </div>
        <Image
          src={project.image}
          alt={`${project.title} website preview`}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover pt-7 transition-transform duration-700 group-hover:scale-105"
        />
        <div className={cn("pointer-events-none absolute inset-0 bg-gradient-to-t opacity-60 mix-blend-soft-light", project.gradient)} />
        <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-royal opacity-0 shadow-glow transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-col gap-2 px-5 pb-6">
        <div className="flex items-center justify-between text-xs text-muted">
          <span className="rounded-full bg-royal/10 px-2.5 py-0.5 font-medium text-royal">{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="text-lg font-semibold text-ink">{project.title}</h3>
        <p className="text-sm text-muted">{project.blurb}</p>
        <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald/10 px-3 py-1 text-xs font-semibold text-emerald">
          {project.result}
        </span>
      </div>
    </motion.a>
  );
}
