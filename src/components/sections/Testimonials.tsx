"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const count = testimonials.length;

  const paginate = useCallback(
    (d: number) => setState(([i]) => [(i + d + count) % count, d]),
    [count]
  );

  useEffect(() => {
    const id = setInterval(() => paginate(1), 6000);
    return () => clearInterval(id);
  }, [paginate]);

  const t = testimonials[index];

  return (
    <section id="testimonials" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          eyebrow="Kind words"
          title="Clients who became"
          highlight="believers"
          ghost="Love"
          className="mb-16"
        />

        <div className="relative mx-auto max-w-3xl rounded-5xl glass grad-border p-8 shadow-card md:p-14">
          <Quote className="mx-auto mb-8 h-10 w-10 text-royal" />
          <div className="relative min-h-[240px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.blockquote
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir >= 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir >= 0 ? -60 : 60 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-8 text-center"
              >
                <span className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber text-amber" />
                  ))}
                </span>
                <p className="text-balance font-display text-2xl font-medium leading-snug text-ink md:text-[1.9rem]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <span className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-white shadow-glow">
                    <Image src={t.img} alt={t.name} fill sizes="56px" className="object-cover" />
                  </span>
                  <div className="text-left">
                    <div className="font-semibold text-ink">{t.name}</div>
                    <div className="text-sm text-muted">{t.role}</div>
                  </div>
                </div>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button onClick={() => paginate(-1)} aria-label="Previous" data-cursor className="flex h-11 w-11 items-center justify-center rounded-full glass text-slate transition-colors hover:text-royal">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((tt, i) => (
                <button
                  key={i}
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  aria-label={`Show testimonial from ${tt.name}`}
                  className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-grad-brand" : "w-2 bg-ink/15"}`}
                />
              ))}
            </div>
            <button onClick={() => paginate(1)} aria-label="Next" data-cursor className="flex h-11 w-11 items-center justify-center rounded-full glass text-slate transition-colors hover:text-royal">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
