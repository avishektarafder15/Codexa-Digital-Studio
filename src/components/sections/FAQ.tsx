"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading eyebrow="FAQ" title="Questions," highlight="answered" ghost="FAQ" className="mb-16" />

        <div className="mx-auto max-w-3xl rounded-4xl glass grad-border p-4 md:p-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} i={i}>
                <div className="border-b border-line last:border-0">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    data-cursor
                    className="flex w-full items-center justify-between gap-4 py-6 text-left"
                  >
                    <span className={`text-lg font-medium transition-colors ${isOpen ? "text-ink" : "text-slate"}`}>
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? "bg-grad-brand text-white shadow-glow" : "bg-white/70 text-slate"}`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-14 text-slate">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
