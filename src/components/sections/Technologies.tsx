"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { technologies } from "@/lib/content";

export function Technologies() {
  const row = [...technologies, ...technologies];
  return (
    <section id="technologies" className="relative overflow-hidden py-28 md:py-36">
      <div className="container">
        <SectionHeading
          eyebrow="Our toolkit"
          title="Built on a"
          highlight="modern stack"
          ghost="Toolkit"
          subtitle="We reach for the best tools for the job — fast, reliable, and future-proof."
          className="mb-16"
        />
      </div>

      <div className="relative flex flex-col gap-4">
        <Marquee items={row} />
        <Marquee items={[...row].reverse()} reverse />
      </div>

      <style>{`@keyframes tmarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}

function Marquee({ items, reverse = false }: { items: { name: string; logo: string }[]; reverse?: boolean }) {
  return (
    <div className="mask-edges w-full overflow-hidden">
      <div
        className="flex w-max shrink-0 gap-4 pr-4"
        style={{ animation: `tmarquee 46s linear infinite${reverse ? " reverse" : ""}` }}
      >
        {items.map((tech, i) => (
          <span
            key={`${tech.name}-${i}`}
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-2xl glass px-6 py-4 text-base font-semibold text-slate shadow-soft transition-all hover:-translate-y-1 hover:text-ink"
          >
            <Image
              src={tech.logo}
              alt={tech.name}
              width={26}
              height={26}
              className="h-6 w-6 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            {tech.name}
          </span>
        ))}
      </div>
    </div>
  );
}
